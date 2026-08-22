import { apiClient } from "./apiClient";

export const MOCK_ATTENDANCE_STATE = {
  isCheckedIn: false,
  checkInTime: null,
  checkOutTime: null,
  weeklyHistory: [
    { day: "Mon", status: "Present", time: "09:04" },
    { day: "Tue", status: "Present", time: "09:11" },
    { day: "Wed", status: "Leave", time: "—" },
    { day: "Thu", status: "Present", time: "09:08" },
    { day: "Fri", status: "Present", time: "09:05" },
  ],
  stats: {
    rate: 94,
    presentDays: 18,
    lateDays: 2,
    leaveDays: 3,
  },
  workforce: {
    total: 126,
    present: 103,
    late: 8,
    onLeave: 8,
    absent: 9,
    notCheckedIn: 6,
  },
};

export const attendanceApi = {
  async getTodayStatus(employeeId) {
    try {
      return await apiClient(`/attendance/today?employeeId=${employeeId}`);
    } catch {
      return {
        isCheckedIn: MOCK_ATTENDANCE_STATE.isCheckedIn,
        checkInTime: MOCK_ATTENDANCE_STATE.checkInTime,
        checkOutTime: MOCK_ATTENDANCE_STATE.checkOutTime,
      };
    }
  },

  async checkIn(employeeId) {
    try {
      return await apiClient("/attendance/check-in", {
        method: "POST",
        body: { employeeId },
      });
    } catch {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      MOCK_ATTENDANCE_STATE.isCheckedIn = true;
      MOCK_ATTENDANCE_STATE.checkInTime = timeStr;
      return { isCheckedIn: true, checkInTime: timeStr };
    }
  },

  async checkOut(employeeId) {
    try {
      return await apiClient("/attendance/check-out", {
        method: "POST",
        body: { employeeId },
      });
    } catch {
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      MOCK_ATTENDANCE_STATE.isCheckedIn = false;
      MOCK_ATTENDANCE_STATE.checkOutTime = timeStr;
      return { isCheckedIn: false, checkOutTime: timeStr };
    }
  },

  async getWeeklyAttendance(employeeId) {
    try {
      return await apiClient(`/attendance/weekly?employeeId=${employeeId}`);
    } catch {
      return MOCK_ATTENDANCE_STATE.weeklyHistory;
    }
  },

  async getAttendanceStats(employeeId) {
    try {
      return await apiClient(`/attendance/stats?employeeId=${employeeId}`);
    } catch {
      return MOCK_ATTENDANCE_STATE.stats;
    }
  },

  async getWorkforceAttendance() {
    try {
      return await apiClient("/attendance/workforce");
    } catch {
      return MOCK_ATTENDANCE_STATE.workforce;
    }
  },
};
