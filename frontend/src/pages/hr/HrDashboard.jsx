import React from "react";
import { Users, UserCheck, Calendar, UserX, AlertTriangle, ArrowRight, ShieldAlert } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useIntelligence } from "../../context/IntelligenceContext";
import { SummaryKpiCard } from "../../components/cards/SummaryKpiCard";
import { InsightCard } from "../../components/insights/InsightCard";
import { Button } from "../../components/ui/Button";

export function HrDashboard({ onNavigate }) {
  const { user } = useAuth();
  const { activeInsights, pendingCount, resolveInsight } = useIntelligence();

  return (
    <div className="space-y-6">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E4E1D3] pb-4">
        <div>
          <h2 className="text-xl lg:text-2xl font-bold text-[#1B2420] tracking-tight">
            Good morning, HR Team 👋
          </h2>
          <p className="text-xs text-[#66716A] mt-0.5">
            Here's what requires your operational attention today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F6E0D7] text-[#BE5238] flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" /> HR Control Center
          </span>
        </div>
      </div>

      {/* Workforce Top KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <SummaryKpiCard
          title="EMPLOYEES"
          value="126"
          subtitle="Total workforce"
          icon={Users}
          color="default"
        />
        <SummaryKpiCard
          title="PRESENT TODAY"
          value="103"
          subtitle="81.7% attendance"
          icon={UserCheck}
          color="success"
        />
        <SummaryKpiCard
          title="ON LEAVE"
          value="8"
          subtitle="Approved leaves"
          icon={Calendar}
          color="info"
        />
        <SummaryKpiCard
          title="ABSENT"
          value="9"
          subtitle="Unexcused / Absent"
          icon={UserX}
          color="danger"
        />
        <SummaryKpiCard
          title="NOT CHECKED IN"
          value="6"
          subtitle="Pending check-in"
          icon={AlertTriangle}
          color="warning"
        />
      </div>

      {/* TODAY'S OPERATIONAL INTELLIGENCE BANNER */}
      <div className="bg-gradient-to-r from-[#24503F] via-[#143024] to-[#1B2420] text-white p-6 rounded-3xl shadow-md border border-[#E4E1D3]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#FEF3C7] text-[#D97706]">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#DFEAE3]">
              OPERATIONAL INTELLIGENCE LAYER
            </span>
          </div>
          <h3 className="text-lg font-bold text-white">
            ⚠ {pendingCount} active items require your immediate review
          </h3>
          <p className="text-xs text-[#DFEAE3] max-w-xl">
            Detecting attendance anomalies, team capacity risks below 50%, and payroll salary variance spikes.
          </p>
        </div>

        <Button
          variant="secondary"
          size="md"
          onClick={() => onNavigate("hr-insights")}
          className="whitespace-nowrap shrink-0"
        >
          Review All Insights <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      {/* Active Insight Feed Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#1B2420]">Active Operational Insights</h3>
          <button
            onClick={() => onNavigate("hr-insights")}
            className="text-xs text-[#24503F] hover:underline font-bold"
          >
            View all ({activeInsights.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeInsights.slice(0, 3).map((insight) => (
            <InsightCard
              key={insight.id}
              insight={insight}
              onResolve={resolveInsight}
              onAction={(ins) => {
                if (ins.type === "PAYROLL_VARIANCE") onNavigate("hr-payroll");
                else if (ins.type === "ATTENDANCE_ANOMALY") onNavigate("hr-attendance");
                else if (ins.type === "LEAVE_RISK") onNavigate("hr-leave");
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
