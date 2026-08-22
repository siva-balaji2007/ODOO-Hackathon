package tn.esprit.intelligence.serviceImpl;

import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.esprit.intelligence.dto.*;
import tn.esprit.intelligence.exceptions.UnauthorizedAccessException;
import tn.esprit.intelligence.models.*;
import tn.esprit.intelligence.security.UserPrincipal;
import tn.esprit.intelligence.service.*;

@Service
public class IntelligenceServiceImpl implements IntelligenceService {

    private static final Logger logger = LoggerFactory.getLogger(IntelligenceServiceImpl.class);

    @Autowired
    private AttendanceClient attendanceClient;

    @Autowired
    private LeaveClient leaveClient;

    @Autowired
    private PayrollClient payrollClient;

    @Autowired
    private EmployeeClient employeeClient;

    @Autowired
    private PriorityEngine priorityEngine;

    @Autowired
    private CorrelationEngine correlationEngine;

    private void verifyHrOrAdmin(UserPrincipal user) {
        if (user == null || (!user.isHr() && !user.isAdmin())) {
            throw new UnauthorizedAccessException("Only HR or Admin personnel can access Operational Intelligence.");
        }
    }

    private int priorityWeight(InsightPriority p) {
        if (p == null) return 99;
        switch (p) {
            case CRITICAL: return 0;
            case HIGH: return 1;
            case MEDIUM: return 2;
            case LOW: return 3;
            default: return 99;
        }
    }

    private int severityWeight(InsightSeverity s) {
        if (s == null) return 99;
        switch (s) {
            case CRITICAL: return 0;
            case HIGH: return 1;
            case MEDIUM: return 2;
            case LOW: return 3;
            default: return 99;
        }
    }

    @Override
    public InsightsResponse getInsights(UserPrincipal user, InsightPriority priority, InsightSource source, String department, Boolean actionRequired) {
        verifyHrOrAdmin(user);

        List<Insight> aggregated = new ArrayList<>();
        Map<String, String> systemStatus = new LinkedHashMap<>();

        List<AttendanceAnomalyDto> anomalies = Collections.emptyList();
        List<LeaveRecordDto> leaves = Collections.emptyList();
        List<PayrollVarianceDto> variances = Collections.emptyList();

        // 1. Fetch Attendance Signals
        try {
            anomalies = attendanceClient.getAttendanceAnomalies();
            systemStatus.put("attendance", attendanceClient.isAvailable() ? "UP" : "DOWN");
            if (anomalies != null) {
                for (AttendanceAnomalyDto a : anomalies) {
                    Insight in = priorityEngine.fromAttendanceAnomaly(a);
                    if (in != null) {
                        aggregated.add(in);
                    }
                }
            }
        } catch (Exception e) {
            systemStatus.put("attendance", "DOWN");
            logger.warn("Attendance aggregation failed: {}", e.getMessage());
        }

        // 2. Fetch Leave Signals
        try {
            leaves = leaveClient.getAllLeaves();
            systemStatus.put("leave", leaveClient.isAvailable() ? "UP" : "DOWN");
            if (leaves != null) {
                for (LeaveRecordDto l : leaves) {
                    if ("PENDING".equalsIgnoreCase(l.getStatus()) || Boolean.TRUE.equals(l.getAvailabilityWarning())
                            || (l.getAvailabilityRatio() != null && l.getAvailabilityRatio() < 75.0)) {
                        Insight in = priorityEngine.fromLeaveRisk(l);
                        if (in != null) {
                            aggregated.add(in);
                        }
                    }
                }
            }
        } catch (Exception e) {
            systemStatus.put("leave", "DOWN");
            logger.warn("Leave aggregation failed: {}", e.getMessage());
        }

        // 3. Fetch Payroll Signals
        try {
            variances = payrollClient.getPayrollVariances();
            systemStatus.put("payroll", payrollClient.isAvailable() ? "UP" : "DOWN");
            if (variances != null) {
                for (PayrollVarianceDto v : variances) {
                    Insight in = priorityEngine.fromPayrollVariance(v);
                    if (in != null) {
                        aggregated.add(in);
                    }
                }
            }
        } catch (Exception e) {
            systemStatus.put("payroll", "DOWN");
            logger.warn("Payroll aggregation failed: {}", e.getMessage());
        }

        // 4. Employee Service Status
        try {
            systemStatus.put("employee", employeeClient.isAvailable() ? "UP" : "DOWN");
        } catch (Exception e) {
            systemStatus.put("employee", "DOWN");
        }

        // 5. Cross-Domain Correlation Synthesis
        try {
            List<DepartmentRiskScore> deptRisks = correlationEngine.computeDepartmentRiskScores(anomalies, leaves, variances);
            List<Insight> correlatedInsights = correlationEngine.synthesizeCorrelatedInsights(deptRisks, anomalies, leaves, variances);
            if (correlatedInsights != null) {
                // Add correlated cross-domain insights at the top
                aggregated.addAll(0, correlatedInsights);
            }
        } catch (Exception e) {
            logger.warn("Correlation synthesis failed: {}", e.getMessage());
        }

        // 6. Assign IDs & Enrich missing employee/dept info if needed
        AtomicInteger idCounter = new AtomicInteger(1001);
        for (Insight in : aggregated) {
            if (in.getId() == null) {
                in.setId("I" + idCounter.getAndIncrement());
            }
            if (in.getEmployeeId() != null && (in.getEmployeeName() == null || in.getDepartment() == null)) {
                try {
                    EmployeeSummaryDto summary = employeeClient.getEmployeeSummary(in.getEmployeeId());
                    if (summary != null) {
                        if (in.getEmployeeName() == null) in.setEmployeeName(summary.getName());
                        if (in.getDepartment() == null) in.setDepartment(summary.getDepartment());
                    }
                } catch (Exception e) {
                    // Ignore enrichment failure
                }
            }
        }

        // 7. Apply Filters
        List<Insight> filtered = aggregated.stream()
            .filter(in -> priority == null || in.getPriority() == priority)
            .filter(in -> source == null || in.getSource() == source)
            .filter(in -> department == null || department.trim().isEmpty() || (in.getDepartment() != null && in.getDepartment().equalsIgnoreCase(department.trim())))
            .filter(in -> actionRequired == null || Objects.equals(in.getActionRequired(), actionRequired))
            .collect(Collectors.toList());

        // 8. Sort by Priority (CRITICAL -> HIGH -> MEDIUM -> LOW), then Severity, then actionRequired, then newest
        Comparator<Insight> comparator = Comparator
            .comparing((Insight i) -> priorityWeight(i.getPriority()))
            .thenComparing((Insight i) -> severityWeight(i.getSeverity()))
            .thenComparing((Insight i) -> Boolean.TRUE.equals(i.getActionRequired()) ? 0 : 1)
            .thenComparing(Insight::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder()));

        filtered.sort(comparator);

        return new InsightsResponse(filtered, systemStatus);
    }

    @Override
    public MetricsResponse getMetrics(UserPrincipal user) {
        verifyHrOrAdmin(user);
        MetricsResponse metrics = new MetricsResponse();

        // 1. Total Employees
        try {
            List<EmployeeResponse> emps = employeeClient.getAllEmployees();
            metrics.setTotalEmployees(emps != null ? emps.size() : 0);
        } catch (Exception e) {
            metrics.setTotalEmployees(0);
        }

        // 2. Attendance Stats
        try {
            List<AttendanceRecordDto> team = attendanceClient.getTeamAttendanceToday();
            if (team != null) {
                long present = team.stream().filter(t -> "PRESENT".equalsIgnoreCase(t.getStatus()) || "LATE".equalsIgnoreCase(t.getStatus()) || "EARLY_LEAVE".equalsIgnoreCase(t.getStatus())).count();
                long missing = team.stream().filter(t -> "MISSING_CHECKOUT".equalsIgnoreCase(t.getStatus())).count();
                metrics.setPresentToday((int) present);
                metrics.setMissingCheckouts((int) missing);
            }
        } catch (Exception e) {
            metrics.setPresentToday(0);
            metrics.setMissingCheckouts(0);
        }

        try {
            List<AttendanceAnomalyDto> anomalies = attendanceClient.getAttendanceAnomalies();
            metrics.setAttendanceAnomalies(anomalies != null ? anomalies.size() : 0);
        } catch (Exception e) {
            metrics.setAttendanceAnomalies(0);
        }

        // 3. Leave Stats
        try {
            List<LeaveRecordDto> leaves = leaveClient.getAllLeaves();
            if (leaves != null) {
                long pending = leaves.stream().filter(l -> "PENDING".equalsIgnoreCase(l.getStatus())).count();
                long risk = leaves.stream().filter(l -> Boolean.TRUE.equals(l.getAvailabilityWarning()) || (l.getAvailabilityRatio() != null && l.getAvailabilityRatio() < 50.0)).count();
                metrics.setPendingLeaves((int) pending);
                metrics.setAvailabilityRiskCount((int) risk);
            }
        } catch (Exception e) {
            metrics.setPendingLeaves(0);
            metrics.setAvailabilityRiskCount(0);
        }

        // 4. Payroll Stats
        try {
            List<PayrollVarianceDto> variances = payrollClient.getPayrollVariances();
            if (variances != null) {
                long review = variances.stream().filter(v -> "PENDING_REVIEW".equalsIgnoreCase(v.getStatus()) || v.getStatus() == null).count();
                metrics.setPayrollReviewCount((int) review);
            }
        } catch (Exception e) {
            metrics.setPayrollReviewCount(0);
        }

        // 5. Computed Insights Counts
        try {
            InsightsResponse ins = getInsights(user, null, null, null, null);
            if (ins.getInsights() != null) {
                long crit = ins.getInsights().stream().filter(i -> i.getPriority() == InsightPriority.CRITICAL).count();
                long high = ins.getInsights().stream().filter(i -> i.getPriority() == InsightPriority.HIGH).count();
                metrics.setCriticalInsights((int) crit);
                metrics.setHighPriorityInsights((int) high);
            }
        } catch (Exception e) {
            metrics.setCriticalInsights(0);
            metrics.setHighPriorityInsights(0);
        }

        return metrics;
    }

    @Override
    public SummaryResponse getSummary(UserPrincipal user) {
        verifyHrOrAdmin(user);
        SummaryResponse summary = new SummaryResponse();

        InsightsResponse ins = getInsights(user, null, null, null, null);
        List<Insight> list = ins.getInsights() != null ? ins.getInsights() : Collections.emptyList();

        int crit = 0;
        int high = 0;
        int med = 0;
        int low = 0;

        for (Insight i : list) {
            if (i.getPriority() == InsightPriority.CRITICAL) crit++;
            else if (i.getPriority() == InsightPriority.HIGH) high++;
            else if (i.getPriority() == InsightPriority.MEDIUM) med++;
            else if (i.getPriority() == InsightPriority.LOW) low++;
        }

        summary.setCriticalCount(crit);
        summary.setHighCount(high);
        summary.setMediumCount(med);
        summary.setLowCount(low);

        if (crit > 0) {
            summary.setOverallRisk("CRITICAL");
        } else if (high > 0) {
            summary.setOverallRisk("HIGH");
        } else if (med > 0) {
            summary.setOverallRisk("MEDIUM");
        } else {
            summary.setOverallRisk("LOW");
        }

        if (!list.isEmpty()) {
            summary.setTopIssue(list.get(0));
        }

        return summary;
    }

    @Override
    public List<DepartmentRiskScore> getDepartmentRiskScores(UserPrincipal user) {
        verifyHrOrAdmin(user);

        List<AttendanceAnomalyDto> anomalies = Collections.emptyList();
        List<LeaveRecordDto> leaves = Collections.emptyList();
        List<PayrollVarianceDto> variances = Collections.emptyList();

        try { anomalies = attendanceClient.getAttendanceAnomalies(); } catch (Exception ignored) {}
        try { leaves = leaveClient.getAllLeaves(); } catch (Exception ignored) {}
        try { variances = payrollClient.getPayrollVariances(); } catch (Exception ignored) {}

        return correlationEngine.computeDepartmentRiskScores(anomalies, leaves, variances);
    }

    @Override
    public DepartmentRiskScore getTopOperationalRisk(UserPrincipal user) {
        List<DepartmentRiskScore> scores = getDepartmentRiskScores(user);
        return scores != null && !scores.isEmpty() ? scores.get(0) : null;
    }
}
