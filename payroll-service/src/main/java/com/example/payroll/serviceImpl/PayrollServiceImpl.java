package com.example.payroll.services;

import com.example.payroll.clients.EmployeeServiceClient;
import com.example.payroll.clients.NotificationServiceClient;
import com.example.payroll.dto.CreatePayrollRequest;
import com.example.payroll.dto.PayrollResponse;
import com.example.payroll.dto.PayrollSummaryResponse;
import com.example.payroll.dto.PayrollVarianceFlagDto;
import com.example.payroll.dto.UpdatePayrollRequest;
import com.example.payroll.entities.PayrollHistory;
import com.example.payroll.entities.PayrollProfile;
import com.example.payroll.entities.PayrollStatus;
import com.example.payroll.exceptions.InvalidCompensationException;
import com.example.payroll.exceptions.PayrollNotFoundException;
import com.example.payroll.exceptions.UnauthorizedAccessException;
import com.example.payroll.repositories.PayrollHistoryRepository;
import com.example.payroll.repositories.PayrollProfileRepository;
import com.example.payroll.security.AuthenticatedUser;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PayrollServiceImpl implements PayrollService {

    @Autowired
    private PayrollProfileRepository payrollProfileRepository;

    @Autowired
    private PayrollHistoryRepository payrollHistoryRepository;

    @Autowired
    private EmployeeServiceClient employeeServiceClient;

    @Autowired
    private NotificationServiceClient notificationServiceClient;

    @Override
    @Transactional
    public PayrollResponse createPayroll(CreatePayrollRequest request, AuthenticatedUser currentUser) {
        enforceHrOrAdmin(currentUser);

        validateAmounts(request.getBaseSalary(), request.getAllowance(), request.getDeductions());
        employeeServiceClient.validateActiveEmployee(request.getEmployeeId());

        BigDecimal netSalary = calculateNetSalary(request.getBaseSalary(), request.getAllowance(), request.getDeductions());

        // Deactivate existing active profile if any
        Optional<PayrollProfile> existingActive = payrollProfileRepository.findByEmployeeIdAndStatus(
                request.getEmployeeId(), PayrollStatus.ACTIVE);
        if (existingActive.isPresent()) {
            PayrollProfile oldProfile = existingActive.get();
            oldProfile.setStatus(PayrollStatus.INACTIVE);
            oldProfile.setEffectiveTo(LocalDate.now());
            payrollProfileRepository.save(oldProfile);
            archiveToHistory(oldProfile);
        }

        PayrollProfile profile = new PayrollProfile();
        profile.setEmployeeId(request.getEmployeeId());
        profile.setBaseSalary(request.getBaseSalary());
        profile.setAllowance(request.getAllowance() != null ? request.getAllowance() : BigDecimal.ZERO);
        profile.setDeductions(request.getDeductions() != null ? request.getDeductions() : BigDecimal.ZERO);
        profile.setNetSalary(netSalary);
        profile.setCurrency(request.getCurrency() != null ? request.getCurrency() : "INR");
        profile.setEffectiveFrom(request.getEffectiveFrom() != null ? request.getEffectiveFrom() : LocalDate.now());
        profile.setStatus(PayrollStatus.ACTIVE);
        profile.setVarianceFlag(false);
        profile.setChangePercentage(BigDecimal.ZERO);

        PayrollProfile saved = payrollProfileRepository.save(profile);
        archiveToHistory(saved);

        return PayrollResponse.fromEntity(saved);
    }

    @Override
    public PayrollResponse getOwnPayroll(AuthenticatedUser currentUser) {
        String empId = currentUser.getEmployeeId();
        PayrollProfile profile = payrollProfileRepository.findByEmployeeIdAndStatus(empId, PayrollStatus.ACTIVE)
                .orElseThrow(() -> new PayrollNotFoundException("No active payroll profile found for employee " + empId));
        return PayrollResponse.fromEntity(profile);
    }

    @Override
    public PayrollResponse getPayrollByEmployeeId(String employeeId, AuthenticatedUser currentUser) {
        if ("EMPLOYEE".equalsIgnoreCase(currentUser.getRole()) && !employeeId.equalsIgnoreCase(currentUser.getEmployeeId())) {
            throw new UnauthorizedAccessException("Employees can only view their own payroll details.");
        }
        PayrollProfile profile = payrollProfileRepository.findByEmployeeIdAndStatus(employeeId, PayrollStatus.ACTIVE)
                .orElseThrow(() -> new PayrollNotFoundException("No active payroll profile found for employee " + employeeId));
        return PayrollResponse.fromEntity(profile);
    }

    @Override
    public List<PayrollHistory> getPayrollHistory(String employeeId, AuthenticatedUser currentUser) {
        if ("EMPLOYEE".equalsIgnoreCase(currentUser.getRole()) && !employeeId.equalsIgnoreCase(currentUser.getEmployeeId())) {
            throw new UnauthorizedAccessException("Employees can only view their own salary history.");
        }
        return payrollHistoryRepository.findByEmployeeIdOrderByCreatedAtDesc(employeeId);
    }

    @Override
    @Transactional
    public PayrollResponse updatePayroll(String employeeId, UpdatePayrollRequest request, AuthenticatedUser currentUser) {
        enforceHrOrAdmin(currentUser);

        validateAmounts(request.getBaseSalary(), request.getAllowance(), request.getDeductions());
        employeeServiceClient.validateActiveEmployee(employeeId);

        BigDecimal newNetSalary = calculateNetSalary(request.getBaseSalary(), request.getAllowance(), request.getDeductions());

        Optional<PayrollProfile> existingActiveOpt = payrollProfileRepository.findByEmployeeIdAndStatus(employeeId, PayrollStatus.ACTIVE);

        if (!existingActiveOpt.isPresent()) {
            // If no active profile exists, create new active profile directly
            CreatePayrollRequest createReq = new CreatePayrollRequest(
                    employeeId, request.getBaseSalary(), request.getAllowance(), request.getDeductions(), "INR", request.getEffectiveFrom()
            );
            return createPayroll(createReq, currentUser);
        }

        PayrollProfile activeProfile = existingActiveOpt.get();
        BigDecimal oldBaseSalary = activeProfile.getBaseSalary();

        // Calculate variance percentage: |((New - Old) / Old) * 100|
        BigDecimal changePercentage = BigDecimal.ZERO;
        if (oldBaseSalary.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal diff = request.getBaseSalary().subtract(oldBaseSalary).abs();
            changePercentage = diff.divide(oldBaseSalary, 4, RoundingMode.HALF_UP).multiply(new BigDecimal("100"));
        }

        boolean requiresReview = changePercentage.compareTo(new BigDecimal("15.0")) > 0;

        if (requiresReview) {
            // SAFE PAYROLL UPDATE FLOW: Keep existing active profile, create proposed profile PENDING_REVIEW
            PayrollProfile proposedProfile = new PayrollProfile();
            proposedProfile.setEmployeeId(employeeId);
            proposedProfile.setBaseSalary(request.getBaseSalary());
            proposedProfile.setAllowance(request.getAllowance() != null ? request.getAllowance() : BigDecimal.ZERO);
            proposedProfile.setDeductions(request.getDeductions() != null ? request.getDeductions() : BigDecimal.ZERO);
            proposedProfile.setNetSalary(newNetSalary);
            proposedProfile.setCurrency(activeProfile.getCurrency());
            proposedProfile.setEffectiveFrom(request.getEffectiveFrom() != null ? request.getEffectiveFrom() : LocalDate.now());
            proposedProfile.setStatus(PayrollStatus.PENDING_REVIEW);
            proposedProfile.setVarianceFlag(true);
            proposedProfile.setChangePercentage(changePercentage.setScale(2, RoundingMode.HALF_UP));

            PayrollProfile savedProposed = payrollProfileRepository.save(proposedProfile);

            // Send notification to Notification Service
            notificationServiceClient.sendPayrollVarianceNotification(
                    employeeId, String.valueOf(savedProposed.getId()), changePercentage.doubleValue()
            );

            return PayrollResponse.fromEntity(savedProposed);
        } else {
            // Direct update for <= 15% change
            activeProfile.setStatus(PayrollStatus.INACTIVE);
            activeProfile.setEffectiveTo(LocalDate.now());
            payrollProfileRepository.save(activeProfile);
            archiveToHistory(activeProfile);

            PayrollProfile newActive = new PayrollProfile();
            newActive.setEmployeeId(employeeId);
            newActive.setBaseSalary(request.getBaseSalary());
            newActive.setAllowance(request.getAllowance() != null ? request.getAllowance() : BigDecimal.ZERO);
            newActive.setDeductions(request.getDeductions() != null ? request.getDeductions() : BigDecimal.ZERO);
            newActive.setNetSalary(newNetSalary);
            newActive.setCurrency(activeProfile.getCurrency());
            newActive.setEffectiveFrom(request.getEffectiveFrom() != null ? request.getEffectiveFrom() : LocalDate.now());
            newActive.setStatus(PayrollStatus.ACTIVE);
            newActive.setVarianceFlag(false);
            newActive.setChangePercentage(changePercentage.setScale(2, RoundingMode.HALF_UP));

            PayrollProfile savedActive = payrollProfileRepository.save(newActive);
            archiveToHistory(savedActive);

            return PayrollResponse.fromEntity(savedActive);
        }
    }

    @Override
    public PayrollSummaryResponse getPayrollSummary(AuthenticatedUser currentUser) {
        enforceHrOrAdmin(currentUser);

        long count = payrollProfileRepository.countActiveEmployeesWithPayroll();
        BigDecimal totalBase = Optional.ofNullable(payrollProfileRepository.sumTotalBaseSalary()).orElse(BigDecimal.ZERO);
        BigDecimal totalAllowance = Optional.ofNullable(payrollProfileRepository.sumTotalAllowance()).orElse(BigDecimal.ZERO);
        BigDecimal totalDeductions = Optional.ofNullable(payrollProfileRepository.sumTotalDeductions()).orElse(BigDecimal.ZERO);
        BigDecimal totalNet = Optional.ofNullable(payrollProfileRepository.sumTotalNetPayroll()).orElse(BigDecimal.ZERO);
        long reviewRequired = payrollProfileRepository.countByStatus(PayrollStatus.PENDING_REVIEW);

        return new PayrollSummaryResponse(count, totalBase, totalAllowance, totalDeductions, totalNet, reviewRequired);
    }

    @Override
    public List<PayrollVarianceFlagDto> getVarianceFlags(AuthenticatedUser currentUser) {
        enforceHrOrAdmin(currentUser);

        List<PayrollProfile> pendingProfiles = payrollProfileRepository.findByVarianceFlagTrueAndStatus(PayrollStatus.PENDING_REVIEW);

        List<PayrollVarianceFlagDto> flags = new ArrayList<>();
        for (PayrollProfile pending : pendingProfiles) {
            BigDecimal oldBase = BigDecimal.ZERO;
            Optional<PayrollProfile> activeOpt = payrollProfileRepository.findByEmployeeIdAndStatus(pending.getEmployeeId(), PayrollStatus.ACTIVE);
            if (activeOpt.isPresent()) {
                oldBase = activeOpt.get().getBaseSalary();
            }

            PayrollVarianceFlagDto flag = new PayrollVarianceFlagDto(
                    pending.getId(),
                    pending.getEmployeeId(),
                    oldBase,
                    pending.getBaseSalary(),
                    pending.getChangePercentage(),
                    "PAYROLL_VARIANCE_REQUIRES_REVIEW",
                    "HIGH",
                    pending.getStatus().name()
            );
            flags.add(flag);
        }
        return flags;
    }

    @Override
    @Transactional
    public PayrollResponse approvePayroll(Long id, AuthenticatedUser currentUser) {
        enforceHrOrAdmin(currentUser);

        PayrollProfile proposedProfile = payrollProfileRepository.findById(id)
                .orElseThrow(() -> new PayrollNotFoundException("Payroll profile not found with ID " + id));

        if (proposedProfile.getStatus() != PayrollStatus.PENDING_REVIEW) {
            throw new InvalidCompensationException("Only PENDING_REVIEW payroll profiles can be approved.");
        }

        // Deactivate previous active profile if present
        Optional<PayrollProfile> previousActive = payrollProfileRepository.findByEmployeeIdAndStatus(
                proposedProfile.getEmployeeId(), PayrollStatus.ACTIVE);
        if (previousActive.isPresent()) {
            PayrollProfile prev = previousActive.get();
            prev.setStatus(PayrollStatus.INACTIVE);
            prev.setEffectiveTo(LocalDate.now());
            payrollProfileRepository.save(prev);
            archiveToHistory(prev);
        }

        // Activate proposed profile
        proposedProfile.setStatus(PayrollStatus.ACTIVE);
        proposedProfile.setVarianceFlag(false);
        PayrollProfile approved = payrollProfileRepository.save(proposedProfile);
        archiveToHistory(approved);

        return PayrollResponse.fromEntity(approved);
    }

    @Override
    @Transactional
    public PayrollResponse rejectPayroll(Long id, AuthenticatedUser currentUser) {
        enforceHrOrAdmin(currentUser);

        PayrollProfile proposedProfile = payrollProfileRepository.findById(id)
                .orElseThrow(() -> new PayrollNotFoundException("Payroll profile not found with ID " + id));

        if (proposedProfile.getStatus() != PayrollStatus.PENDING_REVIEW) {
            throw new InvalidCompensationException("Only PENDING_REVIEW payroll profiles can be rejected.");
        }

        proposedProfile.setStatus(PayrollStatus.REJECTED);
        PayrollProfile rejected = payrollProfileRepository.save(proposedProfile);
        archiveToHistory(rejected);

        return PayrollResponse.fromEntity(rejected);
    }

    private void validateAmounts(BigDecimal baseSalary, BigDecimal allowance, BigDecimal deductions) {
        if (baseSalary == null || baseSalary.compareTo(BigDecimal.ZERO) < 0) {
            throw new InvalidCompensationException("Base salary cannot be negative or null.");
        }
        BigDecimal allow = allowance != null ? allowance : BigDecimal.ZERO;
        BigDecimal ded = deductions != null ? deductions : BigDecimal.ZERO;

        if (allow.compareTo(BigDecimal.ZERO) < 0) {
            throw new InvalidCompensationException("Allowance cannot be negative.");
        }
        if (ded.compareTo(BigDecimal.ZERO) < 0) {
            throw new InvalidCompensationException("Deductions cannot be negative.");
        }

        BigDecimal grossSalary = baseSalary.add(allow);
        if (ded.compareTo(grossSalary) > 0) {
            throw new InvalidCompensationException("Deductions (" + ded + ") exceed gross salary (" + grossSalary + ").");
        }
    }

    private BigDecimal calculateNetSalary(BigDecimal baseSalary, BigDecimal allowance, BigDecimal deductions) {
        BigDecimal allow = allowance != null ? allowance : BigDecimal.ZERO;
        BigDecimal ded = deductions != null ? deductions : BigDecimal.ZERO;
        return baseSalary.add(allow).subtract(ded);
    }

    private void archiveToHistory(PayrollProfile profile) {
        PayrollHistory history = new PayrollHistory();
        history.setPayrollProfileId(profile.getId());
        history.setEmployeeId(profile.getEmployeeId());
        history.setBaseSalary(profile.getBaseSalary());
        history.setAllowance(profile.getAllowance());
        history.setDeductions(profile.getDeductions());
        history.setNetSalary(profile.getNetSalary());
        history.setEffectiveFrom(profile.getEffectiveFrom());
        history.setEffectiveTo(profile.getEffectiveTo());
        history.setStatus(profile.getStatus().name());
        payrollHistoryRepository.save(history);
    }

    private void enforceHrOrAdmin(AuthenticatedUser currentUser) {
        String role = currentUser.getRole();
        if (!"HR".equalsIgnoreCase(role) && !"ADMIN".equalsIgnoreCase(role)) {
            throw new UnauthorizedAccessException("Access denied. HR or ADMIN role required.");
        }
    }
}
