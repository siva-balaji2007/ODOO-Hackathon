import React from "react";
import {
  ShieldAlert,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  Clock,
  DollarSign,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  Activity,
  Layers,
} from "lucide-react";
import { Button } from "../ui/Button";
import { useIntelligence } from "../../context/IntelligenceContext";

export function OperationalDecisionCard({ onNavigate }) {
  const { topRisk, isSimulatedCrisis, toggleScenarioSimulation } = useIntelligence();

  if (!topRisk) return null;

  const {
    department,
    overallScore,
    riskLevel,
    availabilityScore,
    attendanceScore,
    payrollScore,
    criticalityWeight,
    teamAvailabilityRatio,
    activeAnomaliesCount,
    pendingPayrollVariancesCount,
    primaryRiskFactor,
    whatHappened,
    why,
    impact,
    recommendedAction,
    actionType,
    actionRoute,
    actionLabel,
  } = topRisk;

  const isCritical = riskLevel === "CRITICAL";
  const isHigh = riskLevel === "HIGH";
  const isMedium = riskLevel === "MEDIUM";

  const getScoreColor = (score) => {
    if (score >= 76) return "text-[#DC2626] border-[#DC2626]";
    if (score >= 51) return "text-[#D97706] border-[#D97706]";
    if (score >= 26) return "text-[#2563EB] border-[#2563EB]";
    return "text-[#059669] border-[#059669]";
  };

  const getBadgeStyle = (level) => {
    if (level === "CRITICAL") return "bg-[#FEF2F2] text-[#DC2626] border-[#DC2626]/30 animate-pulse";
    if (level === "HIGH") return "bg-[#FEF3C7] text-[#D97706] border-[#D97706]/30";
    if (level === "MEDIUM") return "bg-[#FEF9C3] text-[#A16207] border-[#EAB308]/30";
    return "bg-[#ECFDF5] text-[#059669] border-[#10B981]/30";
  };

  const handleAction = () => {
    if (actionRoute) {
      if (actionRoute.includes("leave")) onNavigate("hr-leave");
      else if (actionRoute.includes("payroll")) onNavigate("hr-payroll");
      else if (actionRoute.includes("attendance")) onNavigate("hr-attendance");
      else if (actionRoute.includes("intelligence")) onNavigate("hr-insights");
    } else {
      onNavigate("hr-insights");
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#090D16] text-white border border-[#334155] shadow-xl p-6 sm:p-8">
      {/* Decorative subtle ambient background */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-[#4F46E5]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-12 w-48 h-48 bg-[#7C3AED]/10 rounded-full blur-2xl pointer-events-none" />

      {/* Top Banner Header & Simulator Toggle */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-[#818CF8] shadow-inner">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#818CF8]">
                DAYFLOW OPERATIONAL DECISION ENGINE
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DC2626]/20 text-[#FCA5A5] border border-[#DC2626]/40">
                CROSS-DOMAIN SYNTHESIS
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mt-0.5">
              {department} Operational Risk Detected
            </h2>
          </div>
        </div>

        {/* Live Scenario Simulator Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleScenarioSimulation}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
              isSimulatedCrisis
                ? "bg-[#DC2626] text-white border-[#DC2626] shadow-md"
                : "bg-white/10 text-white/80 hover:bg-white/20 border-white/20"
            }`}
            title="Toggle Live Cross-Domain Correlation Crisis Simulation for Demonstration"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isSimulatedCrisis ? "Simulating Crisis (82/100)" : "Simulating Healthy State"}</span>
          </button>
        </div>
      </div>

      {/* Main Core: Risk Gauge & Explainability Breakdown */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left Col: Deterministic Risk Score Gauge */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xs">
          <div>
            <div className="flex items-center justify-between text-xs text-white/60 mb-2">
              <span className="font-semibold uppercase tracking-wider">Operational Risk Score</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${getBadgeStyle(riskLevel)}`}>
                {riskLevel} RISK
              </span>
            </div>

            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-5xl font-black tracking-tight text-white font-mono">
                {overallScore}
              </span>
              <span className="text-xl font-bold text-white/40 font-mono">/100</span>
            </div>

            {/* Score Progress Bar */}
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mt-3 p-0.5">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isCritical ? "bg-gradient-to-r from-[#D97706] to-[#DC2626]" : isHigh ? "bg-[#D97706]" : "bg-[#4F46E5]"
                }`}
                style={{ width: `${Math.max(8, overallScore)}%` }}
              />
            </div>
            <p className="text-[11px] text-white/60 mt-2">
              Calculated deterministically from <strong>Availability (40 pts)</strong>, <strong>Attendance Patterns (25 pts)</strong>, and <strong>Payroll Variance (20 pts)</strong>.
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-white/60">Primary Driver:</span>
            <span className="font-bold text-[#FCA5A5] truncate max-w-[180px]">{primaryRiskFactor}</span>
          </div>
        </div>

        {/* Right Col: "Why This Matters" Explainability Breakdown */}
        <div className="lg:col-span-8 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#818CF8] flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5" /> WHY THIS MATTERS — DOMAIN BREAKDOWN
              </span>
              <span className="text-[11px] text-white/40 font-mono">3 Signals Correlated</span>
            </div>

            <div className="space-y-3">
              {/* Availability Signal */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/80 font-medium flex items-center gap-1.5">
                    <TrendingDown className="w-3.5 h-3.5 text-[#F87171]" /> Team Availability
                  </span>
                  <span className="font-bold text-[#FCA5A5] font-mono">
                    {teamAvailabilityRatio !== null ? `${teamAvailabilityRatio}% (40 pts)` : "100% (0 pts)"}
                  </span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#DC2626] rounded-full transition-all duration-300"
                    style={{ width: `${(availabilityScore / 40) * 100}%` }}
                  />
                </div>
              </div>

              {/* Attendance Pattern Signal */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/80 font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FBBF24]" /> Attendance Pattern Risk
                  </span>
                  <span className="font-bold text-[#FDE68A] font-mono">
                    {activeAnomaliesCount} anomalies ({attendanceScore} pts)
                  </span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D97706] rounded-full transition-all duration-300"
                    style={{ width: `${(attendanceScore / 25) * 100}%` }}
                  />
                </div>
              </div>

              {/* Payroll Variance Signal */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-white/80 font-medium flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-[#60A5FA]" /> Payroll Variance Risk
                  </span>
                  <span className="font-bold text-[#93C5FD] font-mono">
                    {pendingPayrollVariancesCount} review pending ({payrollScore} pts)
                  </span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                    style={{ width: `${(payrollScore / 20) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
            <span>Critical Cascade Multiplier: <strong>+{criticalityWeight} pts</strong></span>
            <span>Last Evaluated: <strong>Real-time</strong></span>
          </div>
        </div>
      </div>

      {/* The 4 Decision Pillars ("What Happened? Why? Impact? What should HR do?") */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 bg-black/20 rounded-2xl p-4 border border-white/10">
        {/* 1. What Happened? */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#818CF8]">
            1. What Happened?
          </div>
          <p className="text-xs text-white/90 leading-relaxed">
            {whatHappened}
          </p>
        </div>

        {/* 2. Why? */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
            2. Why?
          </div>
          <p className="text-xs text-white/90 leading-relaxed">
            {why}
          </p>
        </div>

        {/* 3. Impact? */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#FCA5A5]">
            3. Impact?
          </div>
          <p className="text-xs text-white/90 leading-relaxed">
            {impact}
          </p>
        </div>

        {/* 4. What Should HR Do? */}
        <div className="space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#A7F3D0]">
            4. Recommended Action
          </div>
          <p className="text-xs text-white/90 leading-relaxed font-semibold">
            {recommendedAction}
          </p>
        </div>
      </div>

      {/* Bottom CTA Action Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t border-white/10">
        <div className="flex items-center gap-2 text-xs text-white/70">
          <CheckCircle2 className="w-4 h-4 text-[#818CF8]" />
          <span>Continuous cross-service telemetry active across Attendance, Leave, & Payroll.</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("hr-insights")}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            Inspect All Signals
          </button>
          <Button
            variant="danger"
            size="md"
            onClick={handleAction}
            className="shadow-lg font-bold bg-[#DC2626] hover:bg-[#B91C1C] text-white"
          >
            {actionLabel || "Review Critical Risk"} <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}
