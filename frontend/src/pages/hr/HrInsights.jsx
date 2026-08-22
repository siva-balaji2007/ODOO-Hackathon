import React, { useState } from "react";
import { ShieldAlert, Filter, CheckCircle2, Layers, RefreshCw, Activity, AlertTriangle } from "lucide-react";
import { useIntelligence } from "../../context/IntelligenceContext";
import { InsightCard } from "../../components/insights/InsightCard";
import { useNotification } from "../../context/NotificationContext";
import { Button } from "../../components/ui/Button";

export function HrInsights({ onNavigate }) {
  const { insights, departmentRisks, resolveInsight, refreshIntelligence, loading } = useIntelligence();
  const { addToast } = useNotification();
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedDept, setSelectedDept] = useState("All");

  const handleResolve = async (id) => {
    await resolveInsight(id);
    addToast("Operational insight acknowledged and marked resolved.", "success");
  };

  const filtered = insights.filter((item) => {
    const matchesCat =
      categoryFilter === "All" ||
      (categoryFilter === "Attendance" && item.type?.includes("ATTENDANCE")) ||
      (categoryFilter === "Payroll" && item.type?.includes("PAYROLL")) ||
      (categoryFilter === "Leave" && (item.type?.includes("LEAVE") || item.type?.includes("TEAM_AVAILABILITY")));

    const matchesPri =
      priorityFilter === "All" ||
      item.priority === priorityFilter ||
      item.severity === priorityFilter;

    const matchesDept =
      selectedDept === "All" ||
      item.department?.toLowerCase() === selectedDept.toLowerCase();

    return matchesCat && matchesPri && matchesDept;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-[#1B2420] tracking-tight">
              Operational Intelligence Feed
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#BE5238] text-white">
              DECISION ENGINE
            </span>
          </div>
          <p className="text-xs text-[#66716A] mt-0.5">
            Cross-domain correlation across Attendance, Leave, & Payroll microservices with deterministic risk scoring.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={refreshIntelligence}
          loading={loading}
          className="text-xs font-semibold"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Recompute Signals
        </Button>
      </div>

      {/* DEPARTMENT OPERATIONAL RISK MATRIX */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-[#1B2420] flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#24503F]" /> Department Operational Risk Scorecards (0–100)
          </h2>
          <span className="text-xs text-[#66716A]">Deterministic Point Weights</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {departmentRisks.map((dept) => {
            const isCrit = dept.riskLevel === "CRITICAL";
            const isHigh = dept.riskLevel === "HIGH";
            const isMed = dept.riskLevel === "MEDIUM";

            return (
              <div
                key={dept.department}
                onClick={() => setSelectedDept(selectedDept === dept.department ? "All" : dept.department)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  selectedDept === dept.department
                    ? "ring-2 ring-[#24503F] bg-[#DFEAE3]/30"
                    : isCrit
                    ? "bg-white border-[#BE5238]/40 hover:border-[#BE5238]"
                    : "bg-white border-[#E4E1D3] hover:border-[#24503F]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-[#1B2420]">{dept.department}</h3>
                    <span className="text-[10px] text-[#66716A] font-semibold">
                      {dept.teamAvailabilityRatio !== null ? `${dept.teamAvailabilityRatio}% availability` : "Normal"}
                    </span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                      isCrit
                        ? "bg-[#F6E0D7] text-[#BE5238]"
                        : isHigh
                        ? "bg-[#FEF3C7] text-[#D97706]"
                        : isMed
                        ? "bg-[#FEF9C3] text-[#A16207]"
                        : "bg-[#DFEAE3] text-[#24503F]"
                    }`}
                  >
                    {dept.riskLevel}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-3xl font-black text-[#1B2420] font-mono">{dept.overallScore}</span>
                  <span className="text-xs text-[#66716A] font-mono">/100</span>
                </div>

                <div className="w-full h-1.5 bg-[#FAFAF7] border border-[#E4E1D3] rounded-full overflow-hidden mt-2">
                  <div
                    className={`h-full rounded-full ${
                      isCrit ? "bg-[#BE5238]" : isHigh ? "bg-[#D97706]" : "bg-[#3E8368]"
                    }`}
                    style={{ width: `${Math.max(5, dept.overallScore)}%` }}
                  />
                </div>

                <p className="text-[10px] text-[#66716A] mt-2 truncate" title={dept.primaryRiskFactor}>
                  {dept.primaryRiskFactor}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Multi-Filter Bar */}
      <div className="flex flex-wrap gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-[#E4E1D3] shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#66716A] uppercase tracking-wider">
            Category:
          </span>
          {["All", "Attendance", "Leave", "Payroll"].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`py-1 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? "bg-[#24503F] text-white"
                  : "bg-[#FAFAF7] text-[#66716A] hover:bg-black/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-[#66716A] uppercase tracking-wider">
            Priority:
          </span>
          {["All", "CRITICAL", "HIGH", "MEDIUM", "LOW"].map((pri) => (
            <button
              key={pri}
              onClick={() => setPriorityFilter(pri)}
              className={`py-1 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                priorityFilter === pri
                  ? "bg-[#1B2420] text-white"
                  : "bg-[#FAFAF7] text-[#66716A] hover:bg-black/5"
              }`}
            >
              {pri}
            </button>
          ))}
        </div>
      </div>

      {/* Insight Cards Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((insight) => (
          <InsightCard
            key={insight.id}
            insight={insight}
            onResolve={handleResolve}
            onAction={(ins) => {
              if (ins.actionRoute) {
                if (ins.actionRoute.includes("leave")) onNavigate("hr-leave");
                else if (ins.actionRoute.includes("payroll")) onNavigate("hr-payroll");
                else if (ins.actionRoute.includes("attendance")) onNavigate("hr-attendance");
              } else {
                if (ins.type?.includes("PAYROLL")) onNavigate("hr-payroll");
                else if (ins.type?.includes("ATTENDANCE")) onNavigate("hr-attendance");
                else onNavigate("hr-leave");
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}
