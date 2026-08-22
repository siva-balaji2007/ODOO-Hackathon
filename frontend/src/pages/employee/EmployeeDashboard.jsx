import React, { useState, useEffect } from "react";
import { Clock, CalendarDays, Wallet, FileText, ArrowRight, CheckCircle2, Sunrise, AlertCircle, Bell } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { HeroAttendanceCard } from "../../components/cards/HeroAttendanceCard";
import { SummaryKpiCard } from "../../components/cards/SummaryKpiCard";
import { formatCurrency } from "../../utils/formatters";
import { leaveApi } from "../../services/leaveApi";
import { attendanceApi } from "../../services/attendanceApi";
import { payrollApi } from "../../services/payrollApi";
import { notificationApi } from "../../services/notificationApi";
import { Button } from "../../components/ui/Button";

export function EmployeeDashboard({ onNavigate }) {
  const { user } = useAuth();
  const [leaveBalance, setLeaveBalance] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [payroll, setPayroll] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [balData, myLeaves, payData, notifs] = await Promise.allSettled([
          leaveApi.getMyBalance(),
          leaveApi.getMyLeaves(),
          payrollApi.getOwnPayroll(),
          notificationApi.getNotifications(),
        ]);

        if (balData.status === "fulfilled" && balData.value) setLeaveBalance(balData.value);
        if (myLeaves.status === "fulfilled" && myLeaves.value) setLeaves(myLeaves.value);
        if (payData.status === "fulfilled" && payData.value) setPayroll(payData.value);
        if (notifs.status === "fulfilled" && notifs.value) setNotifications(notifs.value);
      } catch (err) {
        console.error("Dashboard error", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const pendingLeavesCount = leaves.filter((l) => l.status === "PENDING").length;

  return (
    <div className="space-y-6">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-[#1B2420] tracking-tight">
            Welcome back, {user?.name?.split(" ")[0] || "Employee"} 👋
          </h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Here is your daily workday status, leave balances, and compensation package.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#DFEAE3] text-[#24503F]">
            EMP ID: {user?.employeeId || user?.id || "EMP1001"}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#E4E1D3] text-[#66716A]">
            {user?.department || user?.dept || "Engineering"}
          </span>
        </div>
      </div>

      {/* Main Grid: Hero Attendance Card + KPI Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <HeroAttendanceCard />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          <SummaryKpiCard
            title="PAID LEAVE BALANCE"
            value={`${leaveBalance?.remainingPaidLeave ?? 18} Days`}
            subtitle="Available balance"
            icon={CalendarDays}
            color="success"
          />
          <SummaryKpiCard
            title="SICK LEAVE BALANCE"
            value={`${leaveBalance?.remainingSickLeave ?? 10} Days`}
            subtitle="Accrued balance"
            icon={Clock}
            color="info"
          />
        </div>
      </div>

      {/* Secondary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <SummaryKpiCard
          title="PENDING LEAVE APPROVALS"
          value={pendingLeavesCount}
          subtitle="Awaiting HR review"
          icon={FileText}
          color={pendingLeavesCount > 0 ? "warning" : "default"}
        />

        <SummaryKpiCard
          title="MONTHLY NET SALARY"
          value={formatCurrency(payroll?.netSalary || 45000)}
          subtitle={`Status: ${payroll?.status || "APPROVED"}`}
          icon={Wallet}
          color="default"
        />

        <div className="bg-gradient-to-tr from-[#24503F] to-[#143024] text-white p-5 rounded-2xl flex flex-col justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#DFEAE3]">
              QUICK ACTION
            </span>
            <h3 className="text-base font-bold mt-1">Request Time Off</h3>
            <p className="text-xs text-[#DFEAE3] mt-1">Submit upcoming leave request to team lead and HR.</p>
          </div>
          <button
            onClick={() => onNavigate("leave")}
            className="mt-4 py-2 px-3 bg-white text-[#143024] hover:bg-[#DFEAE3] rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            Request Leave <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notifications & Recent Requests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leave Requests */}
        <div className="bg-white rounded-2xl border border-[#E4E1D3] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1B2420]">Recent Leave Requests</h3>
            <button
              onClick={() => onNavigate("leave")}
              className="text-xs text-[#24503F] font-bold hover:underline cursor-pointer"
            >
              View all →
            </button>
          </div>

          <div className="space-y-2.5">
            {leaves.slice(0, 3).map((l) => (
              <div
                key={l.id || l.leaveCode}
                className="flex items-center justify-between p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3]/60 text-xs"
              >
                <div>
                  <div className="font-bold text-[#1B2420]">
                    {l.leaveType?.replace(/_/g, " ") || "Paid Leave"}
                  </div>
                  <span className="text-[10px] text-[#66716A] font-mono">
                    {l.startDate} → {l.endDate}
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    l.status === "APPROVED"
                      ? "bg-[#DFEAE3] text-[#24503F]"
                      : l.status === "PENDING"
                      ? "bg-[#FEF3C7] text-[#D97706]"
                      : "bg-[#F6E0D7] text-[#BE5238]"
                  }`}
                >
                  {l.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications Digest */}
        <div className="bg-white rounded-2xl border border-[#E4E1D3] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1B2420]">Workday Notifications</h3>
            <button
              onClick={() => onNavigate("notifications")}
              className="text-xs text-[#24503F] font-bold hover:underline cursor-pointer"
            >
              View all →
            </button>
          </div>

          <div className="space-y-2.5">
            {notifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className="flex items-start gap-3 p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3]/60 text-xs"
              >
                <div className="p-1.5 rounded-lg bg-[#DFEAE3] text-[#24503F] shrink-0 mt-0.5">
                  <Bell className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1B2420]">{n.title}</h4>
                  <p className="text-[11px] text-[#66716A] mt-0.5">{n.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
