import React, { useState, useEffect } from "react";
import { Clock, CalendarDays, Wallet, FileText, ArrowRight, CheckCircle2, Sunrise, AlertCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { HeroAttendanceCard } from "../../components/cards/HeroAttendanceCard";
import { SummaryKpiCard } from "../../components/cards/SummaryKpiCard";
import { formatCurrency } from "../../utils/formatters";
import { leaveApi } from "../../services/leaveApi";
import { attendanceApi } from "../../services/attendanceApi";
import { payrollApi } from "../../services/payrollApi";

export function EmployeeDashboard({ onNavigate }) {
  const { user } = useAuth();
  const [stats, setStats] = useState({ rate: 94 });
  const [leaveBalance, setLeaveBalance] = useState({ paidLeave: 8 });
  const [pendingRequests, setPendingRequests] = useState(1);
  const [salary, setSalary] = useState(42000);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const attStats = await attendanceApi.getAttendanceStats(user?.id);
        if (attStats) setStats(attStats);

        const leaveBal = await leaveApi.getLeaveBalance(user?.id);
        if (leaveBal) setLeaveBalance(leaveBal);

        const requests = await leaveApi.getLeaveRequests(user?.id);
        const pending = requests.filter((r) => r.status === "Pending").length;
        setPendingRequests(pending);

        const salData = await payrollApi.getEmployeeSalary(user?.id);
        if (salData?.netSalary) setSalary(salData.netSalary);
      } catch (err) {
        console.error("Dashboard data fetch error", err);
      }
    }
    loadDashboardData();
  }, [user]);

  const recentActivity = [
    { text: "Checked in for standard shift", time: "09:08 AM", icon: Sunrise, type: "success" },
    { text: "Submitted 3-day leave request for Aug 25–27", time: "Yesterday", icon: CalendarDays, type: "info" },
    { text: "Monthly compensation details generated", time: "Aug 20", icon: Wallet, type: "default" },
  ];

  return (
    <div className="space-y-6">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E4E1D3] pb-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-[#1B2420] tracking-tight">
            Good morning, {user?.name?.split(" ")[0] || "Employee"} 👋
          </h2>
          <p className="text-xs text-[#66716A] mt-0.5">
            Here's your workday at a glance.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#DFEAE3] text-[#24503F]">
            EMP ID: {user?.id || "EMP1001"}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-[#E4E1D3] text-[#66716A]">
            {user?.dept || "Engineering"}
          </span>
        </div>
      </div>

      {/* Main Grid: Hero Attendance Card + Summary KPI Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <HeroAttendanceCard employeeId={user?.id} />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
          <SummaryKpiCard
            title="ATTENDANCE RATE"
            value={`${stats.rate}%`}
            subtitle="Current month"
            icon={Clock}
            color="success"
          />
          <SummaryKpiCard
            title="LEAVE BALANCE"
            value={`${leaveBalance.paidLeave || 8} Days`}
            subtitle="Paid leave remaining"
            icon={CalendarDays}
            color="info"
          />
        </div>
      </div>

      {/* Secondary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <SummaryKpiCard
          title="PENDING REQUESTS"
          value={pendingRequests}
          subtitle="Awaiting HR approval"
          icon={FileText}
          color={pendingRequests > 0 ? "warning" : "default"}
        />
        <SummaryKpiCard
          title="MONTHLY NET SALARY"
          value={formatCurrency(salary)}
          subtitle="Current payout package"
          icon={Wallet}
          color="default"
        />
        <div className="bg-gradient-to-tr from-[#24503F] to-[#143024] text-white p-5 rounded-2xl flex flex-col justify-between shadow-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#DFEAE3]">
              QUICK ACTION
            </span>
            <h4 className="text-base font-bold mt-1">Apply for Leave</h4>
            <p className="text-xs text-[#DFEAE3] mt-1">Submit upcoming time-off request to HR.</p>
          </div>
          <button
            onClick={() => onNavigate("leave")}
            className="mt-4 py-2 px-3 bg-white text-[#143024] hover:bg-[#DFEAE3] rounded-xl text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            Request Leave <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] p-6 shadow-xs">
        <h3 className="text-sm font-bold text-[#1B2420] mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((act, index) => {
            const Icon = act.icon;
            return (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3]/60 text-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-[#DFEAE3] text-[#24503F]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-semibold text-[#1B2420]">{act.text}</span>
                </div>
                <span className="text-[#9AA39C] font-mono">{act.time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
