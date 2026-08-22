import { apiClient } from "./apiClient";

export const MOCK_TODAY_ATTENDANCE = {
  id: 101,
  employeeId: "EMP1001",
  employeeName: "Arun Kumar",
  date: new Date().toISOString().split("T")[0],
  checkInTime: "09:08:00",
  checkOutTime: null,
  status: "PRESENT",
  workingHours: "5.8",
  notes: "On-time check in",
};

export const MOCK_ATTENDANCE_HISTORY = [
  { id: 1, date: "2026-08-22", checkInTime: "09:08:00", checkOutTime: null, status: "PRESENT", workingHours: "5.8", notes: "" },
  { id: 2, date: "2026-08-21", checkInTime: "09:15:00", checkOutTime: "18:20:00", status: "PRESENT", workingHours: "9.1", notes: "" },
  { id: 3, date: "2026-08-20", checkInTime: "09:42:00", checkOutTime: "18:30:00", status: "LATE", workingHours: "8.8", notes: "Traffic delay" },
  { id: 4, date: "2026-08-19", checkInTime: "09:05:00", checkOutTime: "18:00:00", status: "PRESENT", workingHours: "8.9", notes: "" },
  { id: 5, date: "2026-08-18", checkInTime: "09:10:00", checkOutTime: "14:00:00", status: "EARLY_LEAVE", workingHours: "4.8", notes: "Doctor appointment" },
  { id: 6, date: "2026-08-15", checkInTime: "09:00:00", checkOutTime: "18:05:00", status: "PRESENT", workingHours: "9.1", notes: "" },
];

export const MOCK_TEAM_ATTENDANCE = [
  { id: 101, employeeId: "EMP1001", employeeName: "Arun Kumar", department: "Engineering", checkInTime: "09:08:00", checkOutTime: null, status: "PRESENT", workingHours: "5.8" },
  { id: 102, employeeId: "EMP1002", employeeName: "Priya Sharma", department: "Engineering", checkInTime: "09:02:00", checkOutTime: null, status: "PRESENT", workingHours: "5.9" },
  { id: 103, employeeId: "EMP1003", employeeName: "Rahul Verma", department: "Design", checkInTime: "09:30:00", checkOutTime: null, status: "PRESENT", workingHours: "5.4" },
  { id: 104, employeeId: "EMP1004", employeeName: "Karthik Iyer", department: "Engineering", checkInTime: "09:55:00", checkOutTime: null, status: "LATE", workingHours: "5.0" },
  { id: 105, employeeId: "EMP1005", employeeName: "Meera Nair", department: "Human Resources", checkInTime: "08:50:00", checkOutTime: null, status: "PRESENT", workingHours: "6.1" },
  { id: 106, employeeId: "EMP1006", employeeName: "Suresh Raina", department: "Sales", checkInTime: null, checkOutTime: null, status: "ON_LEAVE", workingHours: "0" },
];

export const MOCK_ANOMALIES = [
  {
    id: "ANOM-101",
    numericId: 101,
    employeeId: "EMP1004",
    employeeName: "Karthik Iyer",
    department: "Engineering",
    type: "ATTENDANCE_PATTERN_ANOMALY",
    severity: "HIGH",
    reason: "3 late check-ins detected in the last 5 working days (09:45, 09:50, 09:55).",
    status: "OPEN",
    createdAt: "2026-08-22T09:55:00",
  },
  {
    id: "ANOM-102",
    numericId: 102,
    employeeId: "EMP1003",
    employeeName: "Rahul Verma",
    department: "Design",
    type: "MISSING_CHECKOUT",
    severity: "MEDIUM",
    reason: "Missing checkout recorded on 2026-08-19.",
    status: "OPEN",
    createdAt: "2026-08-20T00:00:00",
  },
];

export const attendanceApi = {
  async checkIn() {
    try {
      const res = await apiClient("/attendance/check-in", { method: "POST" });
      return res?.attendance || res?.data || res;
    } catch (err) {
      console.warn("Check-in offline fallback:", err.message);
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];
      MOCK_TODAY_ATTENDANCE.checkInTime = timeStr;
      MOCK_TODAY_ATTENDANCE.status = "PRESENT";
      return MOCK_TODAY_ATTENDANCE;
    }
  },

  async checkOut() {
    try {
      const res = await apiClient("/attendance/check-out", { method: "POST" });
      return res?.attendance || res?.data || res;
    } catch (err) {
      console.warn("Check-out offline fallback:", err.message);
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];
      MOCK_TODAY_ATTENDANCE.checkOutTime = timeStr;
      return MOCK_TODAY_ATTENDANCE;
    }
  },

  async getTodayAttendance() {
    try {
      const res = await apiClient("/attendance/me/today");
      return res?.data || res;
    } catch (err) {
      return MOCK_TODAY_ATTENDANCE;
    }
  },

  async getMyWeeklyAttendance() {
    try {
      const res = await apiClient("/attendance/me/weekly");
      return res?.data || res;
    } catch (err) {
      return {
        employeeId: "EMP1001",
        records: [
          { day: "Mon", status: "PRESENT", hours: 8.5 },
          { day: "Tue", status: "PRESENT", hours: 9.0 },
          { day: "Wed", status: "LATE", hours: 8.2 },
          { day: "Thu", status: "PRESENT", hours: 8.8 },
          { day: "Fri", status: "PRESENT", hours: 6.0 },
          { day: "Sat", status: "WEEKEND", hours: 0 },
          { day: "Sun", status: "WEEKEND", hours: 0 },
        ],
      };
    }
  },

  async getMyHistory() {
    try {
      const res = await apiClient("/attendance/me");
      return res?.data || res || MOCK_ATTENDANCE_HISTORY;
    } catch (err) {
      return MOCK_ATTENDANCE_HISTORY;
    }
  },

  async getTeamAttendance({ department, status, date } = {}) {
    const params = new URLSearchParams();
    if (department && department !== "All") params.append("department", department);
    if (status && status !== "All") params.append("status", status);
    if (date) params.append("date", date);

    const qs = params.toString();
    try {
      const res = await apiClient(`/attendance/team${qs ? `?${qs}` : ""}`);
      return res?.data || res || MOCK_TEAM_ATTENDANCE;
    } catch (err) {
      return MOCK_TEAM_ATTENDANCE;
    }
  },

  async getAnomalies() {
    try {
      const res = await apiClient("/attendance/anomalies");
      return res?.data || res || MOCK_ANOMALIES;
    } catch (err) {
      return MOCK_ANOMALIES;
    }
  },
};
