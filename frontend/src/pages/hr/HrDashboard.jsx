import React from "react";
import {
  Users,
  UserCheck,
  Calendar,
  UserX,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
  Clock,
  DollarSign,
  TrendingDown,
  FileCheck,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useIntelligence } from "../../context/IntelligenceContext";
import { SummaryKpiCard } from "../../components/cards/SummaryKpiCard";
import { OperationalDecisionCard } from "../../components/insights/OperationalDecisionCard";
import { InsightCard } from "../../components/insights/InsightCard";
import { Button } from "../../components/ui/Button";

export function HrDashboard({ onNavigate }) {
  const { user } = useAuth();
  const { activeInsights, metrics, resolveInsight } = useIntelligence();

  return (
    <div className="space-y-8">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[#0F172A] tracking-tight">
            Good morning, HR Operations 👋
          </h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Continuous cross-service telemetry and prioritized operational decisions.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EEF2FF] text-[#4F46E5] flex items-center gap-1.5 border border-[#6366F1]/20">
            <ShieldAlert className="w-3.5 h-3.5 text-[#4F46E5]" /> HR Command Center
          </span>
        </div>
      </div>

      {/* QUICK HR ACTIONS BAR */}
      <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
          HR Action Shortcuts
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("hr-leave")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <FileCheck className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Review Leave Requests
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("hr-payroll")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <DollarSign className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Review Payroll Queue
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("hr-attendance")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <Clock className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Attendance Monitoring
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("hr-directory")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <Users className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Employee Directory
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate("hr-insights")}
            className="text-xs font-bold hover:border-[#4F46E5]"
          >
            <ShieldAlert className="w-3.5 h-3.5 mr-1 text-[#4F46E5]" /> Intelligence Feed
          </Button>
        </div>
      </div>

      {/* Workforce Real-time Top KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <SummaryKpiCard
          title="TOTAL WORKFORCE"
          value={metrics?.totalEmployees || "126"}
          subtitle="Active roster"
          icon={Users}
          color="default"
          onClick={() => onNavigate("hr-directory")}
        />
        <SummaryKpiCard
          title="PRESENT TODAY"
          value={metrics?.presentToday || "103"}
          subtitle="81.7% attendance"
          icon={UserCheck}
          color="success"
          onClick={() => onNavigate("hr-attendance")}
        />
        <SummaryKpiCard
          title="PENDING LEAVES"
          value={metrics?.pendingLeaves || "1"}
          subtitle="Requires HR review"
          icon={Calendar}
          color="info"
          onClick={() => onNavigate("hr-leave")}
        />
        <SummaryKpiCard
          title="ATTENDANCE ANOMALIES"
          value={metrics?.attendanceAnomalies || "3"}
          subtitle="Pattern flags"
          icon={AlertTriangle}
          color="warning"
          onClick={() => onNavigate("hr-attendance")}
        />
        <SummaryKpiCard
          title="PAYROLL AUDITS"
          value={metrics?.payrollReviewCount || "2"}
          subtitle=">15% variance reviews"
          icon={DollarSign}
          color="danger"
          onClick={() => onNavigate("hr-payroll")}
        />
      </div>

      {/* CENTERPIECE: OPERATIONAL DECISION ENGINE CARD */}
      <OperationalDecisionCard onNavigate={onNavigate} />

      {/* Active Prioritized Operational Insights Feed */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">Prioritized Operational Action Feed</h2>
            <p className="text-xs text-[#64748B]">Surfacing issues across Attendance, Leave, & Payroll ranked by urgency.</p>
          </div>
          <button
            onClick={() => onNavigate("hr-insights")}
            className="text-xs text-[#4F46E5] hover:underline font-bold cursor-pointer"
          >
            View all ({activeInsights.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeInsights.slice(0, 3).map((insight) => (
            <InsightCard
              key={insight.id}
              insight={insight}
              onResolve={resolveInsight}
              onAction={(ins) => {
                if (ins.actionRoute) {
                  if (ins.actionRoute.includes("leave")) onNavigate("hr-leave");
                  else if (ins.actionRoute.includes("payroll")) onNavigate("hr-payroll");
                  else if (ins.actionRoute.includes("attendance")) onNavigate("hr-attendance");
                  else onNavigate("hr-insights");
                } else {
                  if (ins.type === "PAYROLL_VARIANCE") onNavigate("hr-payroll");
                  else if (ins.type === "ATTENDANCE_ANOMALY" || ins.type === "ATTENDANCE_PATTERN_ANOMALY") onNavigate("hr-attendance");
                  else onNavigate("hr-leave");
                }
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
