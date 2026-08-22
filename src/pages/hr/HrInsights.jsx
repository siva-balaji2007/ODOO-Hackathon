import React, { useState } from "react";
import { ShieldAlert, Filter, CheckCircle2 } from "lucide-react";
import { useIntelligence } from "../../context/IntelligenceContext";
import { InsightCard } from "../../components/insights/InsightCard";
import { useNotification } from "../../context/NotificationContext";

export function HrInsights({ onNavigate }) {
  const { insights, resolveInsight } = useIntelligence();
  const { addToast } = useNotification();
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  const handleResolve = async (id) => {
    await resolveInsight(id);
    addToast("Insight acknowledged and marked resolved.", "success");
  };

  const filtered = insights.filter((item) => {
    const matchesCat =
      categoryFilter === "All" ||
      (categoryFilter === "Attendance" && item.type === "ATTENDANCE_ANOMALY") ||
      (categoryFilter === "Payroll" && item.type === "PAYROLL_VARIANCE") ||
      (categoryFilter === "Leave" && item.type === "LEAVE_RISK");

    const matchesSev = severityFilter === "All" || item.severity === severityFilter;

    return matchesCat && matchesSev;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Operational Intelligence Layer</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          Real-time anomaly detection, team availability risks, and payroll variance alerts
        </p>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-[#E4E1D3]">
        <div className="flex items-center gap-2">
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

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#66716A] uppercase tracking-wider">
            Severity:
          </span>
          {["All", "High", "Medium", "Low"].map((sev) => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={`py-1 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                severityFilter === sev
                  ? "bg-[#1B2420] text-white"
                  : "bg-[#FAFAF7] text-[#66716A] hover:bg-black/5"
              }`}
            >
              {sev}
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
              if (ins.type === "PAYROLL_VARIANCE") onNavigate("hr-payroll");
              else if (ins.type === "ATTENDANCE_ANOMALY") onNavigate("hr-attendance");
              else if (ins.type === "LEAVE_RISK") onNavigate("hr-leave");
            }}
          />
        ))}
      </div>
    </div>
  );
}
