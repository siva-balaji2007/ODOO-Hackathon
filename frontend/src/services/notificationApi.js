import { apiClient } from "./apiClient";

export const MOCK_NOTIFICATIONS = [
  {
    id: 1,
    type: "CRITICAL",
    severity: "CRITICAL",
    category: "Team Availability",
    title: "Engineering Availability Warning",
    message: "Engineering capacity will fall below 50% (40% capacity) on Aug 25–27 if Arun Kumar's leave is approved.",
    time: "5 min ago",
    timestamp: "2026-08-22T09:30:00",
    read: false,
    actionRoute: "/hr/leave",
  },
  {
    id: 2,
    type: "HIGH",
    severity: "HIGH",
    category: "Payroll Variance",
    title: "High Payroll Variance Flagged",
    message: "Priya Sharma's salary changed by +25% (₹40,000 → ₹50,000) requiring mandatory HR sign-off.",
    time: "15 min ago",
    timestamp: "2026-08-22T09:15:00",
    read: false,
    actionRoute: "/hr/payroll",
  },
  {
    id: 3,
    type: "HIGH",
    severity: "HIGH",
    category: "Attendance Anomaly",
    title: "Attendance Pattern Anomaly",
    message: "Karthik Iyer has logged 3 late check-ins in the last 5 working days.",
    time: "45 min ago",
    timestamp: "2026-08-22T08:45:00",
    read: false,
    actionRoute: "/hr/attendance",
  },
  {
    id: 4,
    type: "SUCCESS",
    severity: "LOW",
    category: "Leave Status",
    title: "Leave Request Approved",
    message: "Rahul Verma's sick leave request for Aug 15–16 was approved.",
    time: "2 hours ago",
    timestamp: "2026-08-22T07:00:00",
    read: true,
    actionRoute: "/employee/leave",
  },
];

export const notificationApi = {
  async getNotifications() {
    try {
      const res = await apiClient("/notifications/me");
      return res?.notifications || res || MOCK_NOTIFICATIONS;
    } catch (err) {
      return MOCK_NOTIFICATIONS;
    }
  },

  async getUnreadCount() {
    try {
      const res = await apiClient("/notifications/me/unread-count");
      return typeof res?.count === "number" ? res.count : MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
    } catch (err) {
      return MOCK_NOTIFICATIONS.filter((n) => !n.read).length;
    }
  },

  async markAsRead(notificationId) {
    try {
      await apiClient(`/notifications/${notificationId}/read`, { method: "PUT" });
    } catch (err) {
      // offline fallback
    }
    const item = MOCK_NOTIFICATIONS.find((n) => n.id === notificationId);
    if (item) item.read = true;
    return item;
  },

  async markAllAsRead() {
    try {
      await apiClient("/notifications/me/read-all", { method: "PUT" });
    } catch (err) {
      // offline fallback
    }
    MOCK_NOTIFICATIONS.forEach((n) => (n.read = true));
    return true;
  },
};
