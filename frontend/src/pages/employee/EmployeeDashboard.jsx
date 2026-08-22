import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, CalendarDays, Wallet, FileText, ArrowRight, CheckCircle2, Sunrise, AlertCircle, Bell, User } from "lucide-react";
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
  const navigate = useNavigate();
  const [leaveBalance, setLeaveBalance] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [payroll, setPayroll] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleNavigate = (path) => {
    if (path.startsWith("/")) navigate(path);
    else navigate(`/employee/${path}`);
    if (onNavigate) onNavigate(path);
  };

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-extrabold text-[#0F172A] tracking-tight">
            Welcome back, {user?.name?.split(" ")[0] || "Employee"} 👋
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Here is your daily workday status, leave balances, and compensation summary.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EEF2FF] text-[#4F46E5] border border-[#6366F1]/20">
            EMP ID: {user?.employeeId || user?.id || "EMP1001"}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#E2E8F0] text-[#64748B]">
            {user?.department || user?.dept || "Engineering"}
          </span>
        </div>
      </div>

      {/* QUICK ACTIONS BAR */}
      <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
          Quick Employee Actions
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleNavigate("attendance")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <Clock className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Check Attendance
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleNavigate("leave")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <CalendarDays className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Request Leave
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleNavigate("salary")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <Wallet className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> View Salary
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleNavigate("notifications")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <Bell className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Notifications
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => handleNavigate("profile")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <User className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> My Profile
          </Button>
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
            onClick={() => handleNavigate("leave")}
          />
          <SummaryKpiCard
            title="SICK LEAVE BALANCE"
            value={`${leaveBalance?.remainingSickLeave ?? 10} Days`}
            subtitle="Accrued balance"
            icon={Clock}
            color="info"
            onClick={() => handleNavigate("leave")}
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
          onClick={() => handleNavigate("leave")}
        />

        <SummaryKpiCard
          title="MONTHLY NET SALARY"
          value={formatCurrency(payroll?.netSalary || 52000)}
          subtitle={`Status: ${payroll?.status || "APPROVED"}`}
          icon={Wallet}
          color="default"
          onClick={() => handleNavigate("salary")}
        />

        <div className="bg-gradient-to-tr from-[#0F172A] to-[#1E293B] text-white p-5 rounded-2xl flex flex-col justify-between shadow-md">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#4F46E5]">
              QUICK ACTION
            </span>
            <h3 className="text-base font-bold mt-1">Request Time Off</h3>
            <p className="text-xs text-[#94A3B8] mt-1">Submit upcoming leave request to team lead and HR.</p>
          </div>
          <button
            onClick={() => handleNavigate("leave")}
            className="mt-4 py-2.5 px-3.5 bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white hover:from-[#4338CA] hover:to-[#4F46E5] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-sm hover:shadow-md"
          >
            Request Leave <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notifications & Recent Requests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leave Requests */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0F172A]">Recent Leave Requests</h3>
            <button
              onClick={() => handleNavigate("leave")}
              className="text-xs text-[#4F46E5] font-bold hover:underline cursor-pointer"
            >
              View all →
            </button>
          </div>

          <div className="space-y-2.5">
            {leaves.slice(0, 3).map((l) => (
              <div
                key={l.id || l.leaveCode}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs cursor-pointer hover:border-[#4F46E5] transition-colors"
                onClick={() => handleNavigate("leave")}
              >
                <div>
                  <div className="font-bold text-[#0F172A]">
                    {l.leaveType?.replace(/_/g, " ") || "Paid Leave"}
                  </div>
                  <span className="text-[10px] text-[#64748B] font-mono">
                    {l.startDate} → {l.endDate}
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    l.status === "APPROVED"
                      ? "bg-[#ECFDF5] text-[#047857] border border-[#10B981]/20"
                      : l.status === "PENDING"
                      ? "bg-[#FEF3C7] text-[#D97706] border border-[#F59E0B]/20"
                      : "bg-[#FEF2F2] text-[#B91C1C] border border-[#EF4444]/20"
                  }`}
                >
                  {l.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications Digest */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#0F172A]">Workday Notifications</h3>
            <button
              onClick={() => handleNavigate("notifications")}
              className="text-xs text-[#4F46E5] font-bold hover:underline cursor-pointer"
            >
              View all →
            </button>
          </div>

          <div className="space-y-2.5">
            {notifications.slice(0, 3).map((n) => (
              <div
                key={n.id}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs cursor-pointer hover:border-[#4F46E5] transition-colors"
                onClick={() => handleNavigate("notifications")}
              >
                <div className="p-1.5 rounded-lg bg-[#EEF2FF] text-[#4F46E5] shrink-0 mt-0.5">
                  <Bell className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#0F172A]">{n.title}</h4>
                  <p className="text-[11px] text-[#64748B] mt-0.5">{n.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
