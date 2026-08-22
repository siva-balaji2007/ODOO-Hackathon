package tn.esprit.leave.serviceImpl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.esprit.leave.dto.DepartmentAvailabilityResponse;
import tn.esprit.leave.dto.EmployeeResponse;
import tn.esprit.leave.entities.LeaveImpactScore;
import tn.esprit.leave.entities.LeaveRequest;
import tn.esprit.leave.entities.LeaveStatus;
import tn.esprit.leave.repositories.LeaveRequestRepository;
import tn.esprit.leave.service.EmployeeClient;
import tn.esprit.leave.service.TeamAvailabilityEngine;

@Service
public class TeamAvailabilityEngineImpl implements TeamAvailabilityEngine {

    private static final Logger logger = LoggerFactory.getLogger(TeamAvailabilityEngineImpl.class);

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @Autowired
    private EmployeeClient employeeClient;

    @Override
    public void calculateAndSetAvailability(LeaveRequest leaveRequest, String department) {
        if (leaveRequest == null) return;

        String dept = (department != null && !department.trim().isEmpty()) ? department.trim() : "General";
        List<EmployeeResponse> deptEmployees = employeeClient.getActiveEmployeesByDepartment(dept);

        int totalEmployees = deptEmployees.size();
        List<String> employeeIds;

        if (totalEmployees > 0) {
            employeeIds = deptEmployees.stream()
                .map(EmployeeResponse::getEmployeeId)
                .filter(id -> id != null && !id.trim().isEmpty())
                .collect(Collectors.toList());
        } else {
            // Default hackathon team size fallback if directory is empty
            totalEmployees = 10;
            employeeIds = Collections.singletonList(leaveRequest.getEmployeeId());
        }

        // Find existing APPROVED and PENDING overlapping leaves in the department
        List<LeaveRequest> overlapping = leaveRequestRepository.findDepartmentOverlappingLeaves(
            employeeIds,
            leaveRequest.getStartDate(),
            leaveRequest.getEndDate(),
            Arrays.asList(LeaveStatus.APPROVED, LeaveStatus.PENDING)
        );

        // Count distinct unavailable employees excluding current employee (who is counted as +1)
        long existingUnavailableCount = overlapping.stream()
            .map(LeaveRequest::getEmployeeId)
            .filter(id -> !id.equalsIgnoreCase(leaveRequest.getEmployeeId()))
            .distinct()
            .count();

        // Formula: Availability Ratio = (N - (L + 1)) / N * 100
        double unavailableWithCurrent = existingUnavailableCount + 1;
        double rawRatio = ((totalEmployees - unavailableWithCurrent) / (double) totalEmployees) * 100.0;
        double ratio = Math.max(0.0, Math.min(100.0, rawRatio));
        ratio = BigDecimal.valueOf(ratio).setScale(1, RoundingMode.HALF_UP).doubleValue();

        leaveRequest.setAvailabilityRatio(ratio);

        if (ratio < 50.0) {
            leaveRequest.setAvailabilityWarning(true);
            leaveRequest.setWarningType("HIGH_IMPACT_AVAILABILITY_WARNING");
            if (ratio < 25.0) {
                leaveRequest.setLeaveImpactScore(LeaveImpactScore.CRITICAL);
            } else {
                leaveRequest.setLeaveImpactScore(LeaveImpactScore.HIGH);
            }
        } else {
            leaveRequest.setAvailabilityWarning(false);
            leaveRequest.setWarningType(null);
            if (ratio >= 75.0) {
                leaveRequest.setLeaveImpactScore(LeaveImpactScore.LOW);
            } else {
                leaveRequest.setLeaveImpactScore(LeaveImpactScore.MEDIUM);
            }
        }

        logger.info("Availability for {} (Dept: {}): Ratio={}% (N={}, L={}, TotalUnavailable={}), Warning={}",
            leaveRequest.getEmployeeId(), dept, ratio, totalEmployees, existingUnavailableCount, unavailableWithCurrent, leaveRequest.getAvailabilityWarning());
    }

    @Override
    public DepartmentAvailabilityResponse evaluateDepartmentAvailability(String department, LocalDate startDate, LocalDate endDate) {
        String dept = (department != null && !department.trim().isEmpty()) ? department.trim() : "General";
        LocalDate start = startDate != null ? startDate : LocalDate.now();
        LocalDate end = endDate != null ? endDate : start;

        List<EmployeeResponse> deptEmployees = employeeClient.getActiveEmployeesByDepartment(dept);
        int totalEmployees = deptEmployees.size();
        List<String> employeeIds;

        if (totalEmployees > 0) {
            employeeIds = deptEmployees.stream()
                .map(EmployeeResponse::getEmployeeId)
                .filter(id -> id != null && !id.trim().isEmpty())
                .collect(Collectors.toList());
        } else {
            totalEmployees = 10;
            employeeIds = Collections.emptyList();
        }

        long unavailableCount = 0;
        if (!employeeIds.isEmpty()) {
            List<LeaveRequest> overlapping = leaveRequestRepository.findDepartmentOverlappingLeaves(
                employeeIds,
                start,
                end,
                Arrays.asList(LeaveStatus.APPROVED, LeaveStatus.PENDING)
            );
            unavailableCount = overlapping.stream()
                .map(LeaveRequest::getEmployeeId)
                .distinct()
                .count();
        }

        double rawRatio = ((totalEmployees - unavailableCount) / (double) totalEmployees) * 100.0;
        double ratio = Math.max(0.0, Math.min(100.0, rawRatio));
        ratio = BigDecimal.valueOf(ratio).setScale(1, RoundingMode.HALF_UP).doubleValue();

        String riskLevel;
        boolean warning = ratio < 50.0;

        if (ratio >= 75.0) {
            riskLevel = "LOW";
        } else if (ratio >= 50.0) {
            riskLevel = "MEDIUM";
        } else if (ratio >= 25.0) {
            riskLevel = "HIGH";
        } else {
            riskLevel = "CRITICAL";
        }

        return new DepartmentAvailabilityResponse(dept, totalEmployees, (int) unavailableCount, ratio, riskLevel, warning);
    }
}
