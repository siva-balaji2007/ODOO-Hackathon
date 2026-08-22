import { apiClient } from "./apiClient";

export const MOCK_DEPARTMENT_RISKS = [
  {
    department: "Engineering",
    overallScore: 82,
    riskLevel: "CRITICAL",
    availabilityScore: 40,
    attendanceScore: 25,
    payrollScore: 20,
    criticalityWeight: 15,
    teamAvailabilityRatio: 40.0,
    activeAnomaliesCount: 3,
    pendingPayrollVariancesCount: 1,
    pendingLeavesCount: 1,
    primaryRiskFactor: "Team Capacity Exhaustion & Operational Risk",
    whatHappened: "Engineering operational capacity is at critical risk (Team Availability: 40%).",
    why: "1 pending high-impact leave request coincides with 3 active attendance anomalies and 1 pending payroll variance (+25%).",
    impact: "High risk of delivery failure, sprint bottlenecks, and severe team overload during the upcoming milestone.",
    recommendedAction: "Review team coverage and pending leave before approving additional requests.",
    actionType: "REVIEW_LEAVE",
    actionRoute: "/hr/leave",
    actionLabel: "Review Leave & Capacity",
    evaluatedAt: "2026-08-22T09:40:00",
  },
  {
    department: "Sales",
    overallScore: 35,
    riskLevel: "MEDIUM",
    availabilityScore: 15,
    attendanceScore: 15,
    payrollScore: 0,
    criticalityWeight: 5,
    teamAvailabilityRatio: 75.0,
    activeAnomaliesCount: 1,
    pendingPayrollVariancesCount: 0,
    pendingLeavesCount: 1,
    primaryRiskFactor: "Moderate Leave Overlap",
    whatHappened: "Sales team shows minor operational variance within acceptable thresholds.",
    why: "1 sales executive on approved vacation; coverage remains above 70%.",
    impact: "Manageable workload shift.",
    recommendedAction: "Monitor weekly attendance logs.",
    actionType: "MONITOR",
    actionRoute: "/hr/attendance",
    actionLabel: "Inspect Timesheet",
    evaluatedAt: "2026-08-22T09:40:00",
  },
  {
    department: "Design",
    overallScore: 18,
    riskLevel: "LOW",
    availabilityScore: 0,
    attendanceScore: 15,
    payrollScore: 0,
    criticalityWeight: 0,
    teamAvailabilityRatio: 100.0,
    activeAnomaliesCount: 1,
    pendingPayrollVariancesCount: 0,
    pendingLeavesCount: 0,
    primaryRiskFactor: "Optimal Operations",
    whatHappened: "Design is operating at optimal capacity with no critical risks.",
    why: "Team availability 100% and single missing checkout punch flagged for review.",
    impact: "Nominal risk. Team is healthy.",
    recommendedAction: "No immediate HR intervention needed.",
    actionType: "NONE",
    actionRoute: "/hr/dashboard",
    actionLabel: "View Summary",
    evaluatedAt: "2026-08-22T09:40:00",
  },
  {
    department: "Human Resources",
    overallScore: 10,
    riskLevel: "LOW",
    availabilityScore: 0,
    attendanceScore: 0,
    payrollScore: 0,
    criticalityWeight: 0,
    teamAvailabilityRatio: 100.0,
    activeAnomaliesCount: 0,
    pendingPayrollVariancesCount: 0,
    pendingLeavesCount: 0,
    primaryRiskFactor: "Optimal Operations",
    whatHappened: "Human Resources team is running normally.",
    why: "Zero unresolved anomalies or leave impact.",
    impact: "None.",
    recommendedAction: "No action required.",
    actionType: "NONE",
    actionRoute: "/hr/dashboard",
    actionLabel: "View Summary",
    evaluatedAt: "2026-08-22T09:40:00",
  },
];

export const MOCK_OPERATIONAL_INSIGHTS = [
  {
    id: "CORR-ENGINEERING",
    type: "TEAM_AVAILABILITY_RISK",
    priority: "CRITICAL",
    severity: "CRITICAL",
    title: "Engineering Operational Risk Detected",
    message: "Engineering capacity will drop to 40% while 3 attendance anomalies and 1 payroll variance require resolution.",
    department: "Engineering",
    isCorrelated: true,
    riskScore: 82,
    whatHappened: "Engineering availability will fall to 40% during the requested leave period.",
    why: "5 team members unavailable + 3 repeated late check-ins indicate capacity risk.",
    impact: "Severe sprint delivery bottlenecks and team exhaustion.",
    recommendedAction: "Review coverage before approving additional leave.",
    actionType: "REVIEW_LEAVE",
    actionRoute: "/hr/leave",
    actionLabel: "Review Risk & Leave",
    actionRequired: true,
    createdAt: "2026-08-22T09:40:00",
  },
  {
    id: "INS-PAYROLL-01",
    type: "PAYROLL_VARIANCE",
    priority: "CRITICAL",
    severity: "CRITICAL",
    title: "High Payroll Variance Flagged (+25%)",
    message: "Priya Sharma's salary changed from ₹40,000 to ₹50,000 (+25%).",
    employeeId: "EMP1002",
    employeeName: "Priya Sharma",
    department: "Engineering",
    isCorrelated: false,
    whatHappened: "Proposed compensation adjustment of +25% for Priya Sharma.",
    why: "Exceeds 15% automatic audit threshold.",
    impact: "Financial budget adjustment for Engineering department.",
    recommendedAction: "Audit compensation adjustment reason and approve or reject.",
    actionType: "REVIEW_PAYROLL",
    actionRoute: "/hr/payroll",
    actionLabel: "Review Salary Variance",
    actionRequired: true,
    createdAt: "2026-08-22T09:15:00",
  },
  {
    id: "INS-ATTENDANCE-01",
    type: "ATTENDANCE_PATTERN_ANOMALY",
    priority: "HIGH",
    severity: "HIGH",
    title: "Repeated Late Attendance Pattern",
    message: "Karthik Iyer has logged 3 late check-ins in the last 5 working days.",
    employeeId: "EMP1004",
    employeeName: "Karthik Iyer",
    department: "Engineering",
    isCorrelated: false,
    whatHappened: "Karthik Iyer has logged 3 late check-ins in recent working days.",
    why: "Arrival timestamp exceeded scheduled start time repeatedly.",
    impact: "Shift schedule disruption.",
    recommendedAction: "Schedule HR 1:1 check-in or inspect attendance logs.",
    actionType: "INVESTIGATE_ATTENDANCE",
    actionRoute: "/hr/attendance",
    actionLabel: "Inspect Timesheet",
    actionRequired: true,
    createdAt: "2026-08-22T08:50:00",
  },
  {
    id: "INS-LEAVE-01",
    type: "TEAM_AVAILABILITY_RISK",
    priority: "HIGH",
    severity: "HIGH",
    title: "Engineering Availability Risk",
    message: "Engineering availability may fall to 40% on Aug 25–27.",
    employeeId: "EMP1001",
    employeeName: "Arun Kumar",
    department: "Engineering",
    isCorrelated: false,
    whatHappened: "Arun Kumar submitted leave request for Aug 25–27.",
    why: "Concurrent leaves in Engineering during this period.",
    impact: "Capacity drops below 50% threshold.",
    recommendedAction: "Inspect availability matrix before approving.",
    actionType: "REVIEW_LEAVE",
    actionRoute: "/hr/leave",
    actionLabel: "Inspect Team Impact",
    actionRequired: true,
    createdAt: "2026-08-22T08:30:00",
  },
];

export const intelligenceApi = {
  async getInsights({ priority, source, department, actionRequired } = {}) {
    const params = new URLSearchParams();
    if (priority && priority !== "All") params.append("priority", priority);
    if (source && source !== "All") params.append("source", source);
    if (department && department !== "All") params.append("department", department);
    if (actionRequired !== undefined && actionRequired !== null) params.append("actionRequired", actionRequired);

    const qs = params.toString();
    try {
      const res = await apiClient(`/intelligence/insights${qs ? `?${qs}` : ""}`);
      return res?.data?.insights || res?.insights || MOCK_OPERATIONAL_INSIGHTS;
    } catch (err) {
      let list = [...MOCK_OPERATIONAL_INSIGHTS];
      if (priority && priority !== "All") list = list.filter((i) => i.priority === priority || i.severity === priority);
      if (department && department !== "All") list = list.filter((i) => i.department === department);
      return list;
    }
  },

  async getMetrics() {
    try {
      const res = await apiClient("/intelligence/metrics");
      return res?.data || res;
    } catch (err) {
      return {
        totalEmployees: 126,
        presentToday: 103,
        missingCheckouts: 2,
        attendanceAnomalies: 3,
        pendingLeaves: 1,
        availabilityRiskCount: 1,
        payrollReviewCount: 2,
        criticalInsights: 2,
        highPriorityInsights: 2,
      };
    }
  },

  async getSummary() {
    try {
      const res = await apiClient("/intelligence/summary");
      return res?.data || res;
    } catch (err) {
      return {
        overallRisk: "CRITICAL",
        criticalCount: 2,
        highCount: 2,
        mediumCount: 1,
        lowCount: 1,
        topIssue: MOCK_OPERATIONAL_INSIGHTS[0],
      };
    }
  },

  async getDepartmentRisks() {
    try {
      const res = await apiClient("/intelligence/risks");
      return res?.data || res || MOCK_DEPARTMENT_RISKS;
    } catch (err) {
      return MOCK_DEPARTMENT_RISKS;
    }
  },

  async getTopOperationalRisk() {
    try {
      const res = await apiClient("/intelligence/risks/top");
      return res?.data || res || MOCK_DEPARTMENT_RISKS[0];
    } catch (err) {
      return MOCK_DEPARTMENT_RISKS[0];
    }
  },
};
