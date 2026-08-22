import { apiClient } from "./apiClient";

export const MOCK_NOTIFICATIONS = [
  {
    id: "notif-1",
    type: "DANGER", // Red
    category: "Payroll Variance",
    title: "Payroll variance detected",
    message: "Priya Sharma's salary changed by 25% (₹40,000 → ₹50,000).",
    time: "5 min ago",
    read: false,
  },
  {
    id: "notif-2",
    type: "WARNING", // Amber
    category: "Team Availability",
    title: "Leave availability warning",
    message: "Engineering availability may fall below 50% for Aug 25–27.",
    time: "20 min ago",
    read: false,
  },
  {
    id: "notif-3",
    type: "SUCCESS", // Green
    category: "Leave Status",
    title: "Leave request approved",
    message: "Priya Sharma's leave request for Aug 25–27 was approved.",
    time: "1 hour ago",
    read: true,
  },
  {
    id: "notif-4",
    type: "WARNING", // Amber
    category: "Attendance Anomaly",
    title: "Attendance anomaly flagged",
    message: "Karthik Iyer has logged 3 late check-ins in the last 5 working days.",
    time: "2 hours ago",
    read: true,
  },
];

export const notificationApi = {
  async getNotifications() {
    try {
      return await apiClient("/notifications");
    } catch {
      return MOCK_NOTIFICATIONS;
    }
  },

  async markAsRead(notificationId) {
    try {
      return await apiClient(`/notifications/${notificationId}/read`, { method: "PUT" });
    } catch {
      const n = MOCK_NOTIFICATIONS.find((item) => item.id === notificationId);
      if (n) n.read = true;
      return MOCK_NOTIFICATIONS;
    }
  },

  async markAllAsRead() {
    try {
      return await apiClient("/notifications/read-all", { method: "PUT" });
    } catch {
      MOCK_NOTIFICATIONS.forEach((n) => (n.read = true));
      return MOCK_NOTIFICATIONS;
    }
  },
};
