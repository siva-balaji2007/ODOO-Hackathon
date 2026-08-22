import { apiClient } from "./apiClient";

export const MOCK_INSIGHTS = [
  {
    id: "ins-101",
    type: "PAYROLL_VARIANCE",
    severity: "High",
    title: "PAYROLL VARIANCE",
    description: "Priya Sharma's salary changed by 25%.",
    previousValue: "₹40,000",
    currentValue: "₹50,000",
    targetEmployee: "Priya Sharma",
    employeeId: "EMP1002",
    requiresAction: true,
    actionText: "Review Salary Change",
    status: "Pending HR Review",
    time: "10 mins ago",
  },
  {
    id: "ins-102",
    type: "ATTENDANCE_ANOMALY",
    severity: "Medium",
    title: "ATTENDANCE ANOMALY",
    description: "Karthik Iyer had 3 late check-ins in the last 5 working days.",
    targetEmployee: "Karthik Iyer",
    employeeId: "EMP1004",
    requiresAction: true,
    actionText: "Review Attendance",
    status: "Requires HR Review",
    time: "25 mins ago",
  },
  {
    id: "ins-103",
    type: "LEAVE_RISK",
    severity: "Medium",
    title: "TEAM AVAILABILITY RISK",
    description: "Engineering availability may fall below 50% on Aug 25–27.",
    targetTeam: "Engineering",
    teamAvailability: 37.5,
    requiresAction: true,
    actionText: "Review Leave Requests",
    status: "Action Recommended",
    time: "1 hour ago",
  },
  {
    id: "ins-104",
    type: "ATTENDANCE_ANOMALY",
    severity: "Low",
    title: "ATTENDANCE ANOMALY",
    description: "Meera Nair logged a partial half-day without prior leave clearance.",
    targetEmployee: "Meera Nair",
    employeeId: "EMP1005",
    requiresAction: true,
    actionText: "Acknowledge",
    status: "Flagged",
    time: "3 hours ago",
  },
];

export const intelligenceApi = {
  async getInsights() {
    try {
      return await apiClient("/intelligence/insights");
    } catch {
      return MOCK_INSIGHTS;
    }
  },

  async resolveInsight(insightId) {
    try {
      return await apiClient(`/intelligence/insights/${insightId}/resolve`, { method: "PUT" });
    } catch {
      const ins = MOCK_INSIGHTS.find((i) => i.id === insightId);
      if (ins) ins.status = "Resolved";
      return MOCK_INSIGHTS;
    }
  },
};
