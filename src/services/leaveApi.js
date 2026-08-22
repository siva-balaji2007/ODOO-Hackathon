import { apiClient } from "./apiClient";

export const MOCK_LEAVE_BALANCE = {
  paidLeave: 8,
  sickLeave: 4,
  unpaidLeave: 0,
};

export const MOCK_LEAVE_REQUESTS = [
  {
    id: "LR-101",
    employeeId: "EMP1002",
    employeeName: "Priya Sharma",
    department: "Engineering",
    leaveType: "Paid Leave",
    startDate: "2026-08-25",
    endDate: "2026-08-27",
    days: 3,
    reason: "Attending technical conference",
    status: "Pending",
    appliedOn: "2026-08-20",
    teamAvailability: 62.5,
    availableCount: 5,
    totalTeamCount: 8,
    impactLevel: "Medium operational impact",
  },
  {
    id: "LR-102",
    employeeId: "EMP1003",
    employeeName: "Rahul Verma",
    department: "Design",
    leaveType: "Sick Leave",
    startDate: "2026-08-22",
    endDate: "2026-08-23",
    days: 2,
    reason: "Fever and rest",
    status: "Pending",
    appliedOn: "2026-08-21",
    teamAvailability: 37.5,
    availableCount: 3,
    totalTeamCount: 8,
    impactLevel: "High operational impact",
  },
  {
    id: "LR-103",
    employeeId: "EMP1001",
    employeeName: "Arun Kumar",
    department: "Engineering",
    leaveType: "Paid Leave",
    startDate: "2026-08-10",
    endDate: "2026-08-11",
    days: 2,
    reason: "Personal work",
    status: "Approved",
    appliedOn: "2026-08-05",
    teamAvailability: 87.5,
    availableCount: 7,
    totalTeamCount: 8,
    impactLevel: "Low impact",
  },
  {
    id: "LR-104",
    employeeId: "EMP1004",
    employeeName: "Karthik Iyer",
    department: "Engineering",
    leaveType: "Sick Leave",
    startDate: "2026-08-02",
    endDate: "2026-08-02",
    days: 1,
    reason: "Dental appointment",
    status: "Rejected",
    appliedOn: "2026-08-01",
    teamAvailability: 50.0,
    availableCount: 4,
    totalTeamCount: 8,
    impactLevel: "Medium operational impact",
  },
];

export const leaveApi = {
  async getLeaveBalance(employeeId) {
    try {
      return await apiClient(`/leave/balance?employeeId=${employeeId}`);
    } catch {
      return MOCK_LEAVE_BALANCE;
    }
  },

  async applyLeave(leaveData) {
    try {
      return await apiClient("/leave/request", {
        method: "POST",
        body: leaveData,
      });
    } catch {
      const newRequest = {
        id: "LR-" + Math.floor(100 + Math.random() * 900),
        employeeId: leaveData.employeeId || "EMP1001",
        employeeName: leaveData.employeeName || "Arun Kumar",
        department: leaveData.department || "Engineering",
        leaveType: leaveData.leaveType,
        startDate: leaveData.startDate,
        endDate: leaveData.endDate,
        days: leaveData.days || 1,
        reason: leaveData.reason,
        status: "Pending",
        appliedOn: new Date().toISOString().split("T")[0],
        teamAvailability: 75.0,
        availableCount: 6,
        totalTeamCount: 8,
        impactLevel: "Low impact",
      };
      MOCK_LEAVE_REQUESTS.unshift(newRequest);
      return newRequest;
    }
  },

  async getLeaveRequests(employeeId) {
    try {
      const query = employeeId ? `?employeeId=${employeeId}` : "";
      return await apiClient(`/leave/requests${query}`);
    } catch {
      if (employeeId) {
        return MOCK_LEAVE_REQUESTS.filter((r) => r.employeeId === employeeId);
      }
      return MOCK_LEAVE_REQUESTS;
    }
  },

  async updateLeaveStatus(requestId, status) {
    try {
      return await apiClient(`/leave/requests/${requestId}/status`, {
        method: "PUT",
        body: { status },
      });
    } catch {
      const req = MOCK_LEAVE_REQUESTS.find((r) => r.id === requestId);
      if (req) req.status = status;
      return req;
    }
  },
};
