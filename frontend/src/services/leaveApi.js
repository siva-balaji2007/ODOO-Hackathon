import { apiClient } from "./apiClient";

export const MOCK_LEAVE_BALANCES = {
  employeeId: "EMP1001",
  totalPaidLeave: 24,
  usedPaidLeave: 6,
  remainingPaidLeave: 18,
  totalSickLeave: 12,
  usedSickLeave: 2,
  remainingSickLeave: 10,
  unpaidLeaveTaken: 0,
};

export const MOCK_LEAVE_REQUESTS = [
  {
    id: 1,
    leaveCode: "LV-1001",
    employeeId: "EMP1001",
    employeeName: "Arun Kumar",
    department: "Engineering",
    leaveType: "PAID_LEAVE",
    startDate: "2026-08-25",
    endDate: "2026-08-27",
    daysCount: 3,
    reason: "Family event",
    status: "PENDING",
    availabilityRatio: 40.0,
    availabilityWarning: true,
    impactSeverity: "CRITICAL",
    createdAt: "2026-08-22T08:30:00",
  },
  {
    id: 2,
    leaveCode: "LV-1002",
    employeeId: "EMP1003",
    employeeName: "Rahul Verma",
    department: "Design",
    leaveType: "SICK_LEAVE",
    startDate: "2026-08-15",
    endDate: "2026-08-16",
    daysCount: 2,
    reason: "Flu and fever",
    status: "APPROVED",
    availabilityRatio: 80.0,
    availabilityWarning: false,
    impactSeverity: "LOW",
    createdAt: "2026-08-14T09:00:00",
  },
  {
    id: 3,
    leaveCode: "LV-1003",
    employeeId: "EMP1006",
    employeeName: "Suresh Raina",
    department: "Sales",
    leaveType: "PAID_LEAVE",
    startDate: "2026-08-20",
    endDate: "2026-08-23",
    daysCount: 4,
    reason: "Annual vacation",
    status: "APPROVED",
    availabilityRatio: 75.0,
    availabilityWarning: false,
    impactSeverity: "LOW",
    createdAt: "2026-08-10T11:00:00",
  },
];

export const leaveApi = {
  async getMyBalance() {
    try {
      const res = await apiClient("/leaves/me/balance");
      return res?.data || res || MOCK_LEAVE_BALANCES;
    } catch (err) {
      return MOCK_LEAVE_BALANCES;
    }
  },

  async getMyLeaves() {
    try {
      const res = await apiClient("/leaves/me");
      return res?.leaves || res?.data || res || MOCK_LEAVE_REQUESTS;
    } catch (err) {
      return MOCK_LEAVE_REQUESTS;
    }
  },

  async createLeaveRequest({ leaveType, startDate, endDate, reason }) {
    try {
      const res = await apiClient("/leaves", {
        method: "POST",
        body: { leaveType, startDate, endDate, reason },
      });
      return res?.leave || res?.data || res;
    } catch (err) {
      console.warn("Create leave fallback:", err.message);
      const newLeave = {
        id: Date.now(),
        leaveCode: "LV-" + Math.floor(1000 + Math.random() * 9000),
        employeeId: "EMP1001",
        employeeName: "Arun Kumar",
        department: "Engineering",
        leaveType,
        startDate,
        endDate,
        daysCount: 2,
        reason,
        status: "PENDING",
        availabilityRatio: 40.0,
        availabilityWarning: true,
        impactSeverity: "CRITICAL",
        createdAt: new Date().toISOString(),
      };
      MOCK_LEAVE_REQUESTS.unshift(newLeave);
      return newLeave;
    }
  },

  async getAllLeaves({ status, department, employeeId } = {}) {
    const params = new URLSearchParams();
    if (status && status !== "All") params.append("status", status);
    if (department && department !== "All") params.append("department", department);
    if (employeeId) params.append("employeeId", employeeId);

    const qs = params.toString();
    try {
      const res = await apiClient(`/leaves${qs ? `?${qs}` : ""}`);
      return res?.leaves || res?.data || res || MOCK_LEAVE_REQUESTS;
    } catch (err) {
      let list = [...MOCK_LEAVE_REQUESTS];
      if (status && status !== "All") list = list.filter((l) => l.status === status);
      if (department && department !== "All") list = list.filter((l) => l.department === department);
      return list;
    }
  },

  async approveLeave(id) {
    try {
      const res = await apiClient(`/leaves/${id}/approve`, { method: "PUT" });
      return res?.leave || res?.data || res;
    } catch (err) {
      const found = MOCK_LEAVE_REQUESTS.find((l) => l.id === id || l.leaveCode === String(id));
      if (found) found.status = "APPROVED";
      return found;
    }
  },

  async rejectLeave(id, reason = "") {
    try {
      const res = await apiClient(`/leaves/${id}/reject`, {
        method: "PUT",
        body: { rejectionReason: reason },
      });
      return res?.leave || res?.data || res;
    } catch (err) {
      const found = MOCK_LEAVE_REQUESTS.find((l) => l.id === id || l.leaveCode === String(id));
      if (found) {
        found.status = "REJECTED";
        found.rejectionReason = reason;
      }
      return found;
    }
  },

  async getDepartmentAvailability(department, startDate, endDate) {
    try {
      const res = await apiClient(`/leaves/impact/department/${department}?startDate=${startDate || ""}&endDate=${endDate || ""}`);
      return res?.data || res;
    } catch (err) {
      return {
        department: department || "Engineering",
        totalEmployees: 12,
        activeLeaves: 4,
        availableEmployees: 8,
        availabilityRatio: 66.7,
        warning: false,
      };
    }
  },
};
