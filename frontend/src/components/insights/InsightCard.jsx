import React, { useState } from "react";
import { AlertTriangle, Clock, Users, DollarSign, ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp, Layers } from "lucide-react";
import { Button } from "../ui/Button";

export function InsightCard({ insight, onAction, onResolve }) {
  const [expanded, setExpanded] = useState(false);

  const {
    id,
    type,
    priority,
    severity,
    title,
    message,
    whatHappened,
    why,
    impact,
    recommendedAction,
    actionType,
    actionRoute,
    actionLabel,
    isCorrelated,
    riskScore,
    department,
    employeeName,
    employeeId,
    status,
    createdAt,
  } = insight;

  const isCritical = priority === "CRITICAL" || severity === "CRITICAL";
  const isHigh = priority === "HIGH" || severity === "HIGH";
  const isResolved = status === "Resolved";

  const getSourceIcon = () => {
    if (isCorrelated) return <Layers className="w-4 h-4 text-[#BE5238]" />;
    if (type?.includes("PAYROLL")) return <DollarSign className="w-4 h-4 text-[#3B82F6]" />;
    if (type?.includes("ATTENDANCE")) return <Clock className="w-4 h-4 text-[#D97706]" />;
    return <Users className="w-4 h-4 text-[#1D4ED8]" />;
  };

  const getBadgeStyle = () => {
    if (isCritical) return "bg-[#F6E0D7] text-[#BE5238] border-[#BE5238]/30";
    if (isHigh) return "bg-[#FEF3C7] text-[#D97706] border-[#D97706]/30";
    return "bg-[#DFEAE3] text-[#24503F] border-[#3E8368]/20";
  };

  return (
    <div
      className={`p-5 rounded-2xl border transition-all duration-150 flex flex-col justify-between ${
        isResolved
          ? "bg-[#FAFAF7] border-[#E4E1D3] opacity-60"
          : isCritical
          ? "bg-white border-[#BE5238]/40 shadow-xs ring-1 ring-[#BE5238]/10"
          : isHigh
          ? "bg-white border-[#D97706]/30 shadow-xs"
          : "bg-white border-[#E4E1D3] shadow-2xs"
      }`}
    >
      <div>
        {/* Card Header: Source & Priority Badge */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-[#FAFAF7] border border-[#E4E1D3]">
              {getSourceIcon()}
            </div>
            <div>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${getBadgeStyle()}`}>
                {priority || severity || "MEDIUM"}
              </span>
              {isCorrelated && (
                <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold bg-[#14261F] text-[#9BE1C3]">
                  CORRELATED
                </span>
              )}
            </div>
          </div>

          {department && (
            <span className="text-[11px] font-bold text-[#66716A] bg-[#FAFAF7] px-2 py-0.5 rounded-md border border-[#E4E1D3]">
              {department}
            </span>
          )}
        </div>

        {/* Title & Message */}
        <h3 className="text-sm font-bold text-[#1B2420] mt-1 leading-snug">
          {title}
        </h3>
        <p className="text-xs text-[#66716A] mt-1 line-clamp-2 leading-relaxed">
          {message || whatHappened}
        </p>

        {/* Target Employee/Dept Metadata */}
        {(employeeName || employeeId) && (
          <div className="flex items-center gap-2 mt-2.5 text-[11px] text-[#66716A]">
            <span>Target: <strong className="text-[#1B2420]">{employeeName || employeeId}</strong></span>
          </div>
        )}

        {/* Expandable Decision Engine Deep-Dive */}
        {(whatHappened || recommendedAction) && (
          <div className="mt-3">
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-[11px] font-bold text-[#24503F] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              {expanded ? "Hide Decision Details" : "View Decision Breakdown"}
              {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>

            {expanded && (
              <div className="mt-2.5 p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] space-y-2 text-[11px]">
                {why && (
                  <div>
                    <strong className="text-[#66716A] block uppercase text-[9px]">Root Cause:</strong>
                    <span className="text-[#1B2420]">{why}</span>
                  </div>
                )}
                {impact && (
                  <div>
                    <strong className="text-[#BE5238] block uppercase text-[9px]">Operational Impact:</strong>
                    <span className="text-[#1B2420]">{impact}</span>
                  </div>
                )}
                {recommendedAction && (
                  <div>
                    <strong className="text-[#24503F] block uppercase text-[9px]">Recommended Action:</strong>
                    <span className="text-[#1B2420] font-semibold">{recommendedAction}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Card Action Footer */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#E4E1D3]/70">
        <span className="text-[10px] text-[#9AA39C] font-medium">
          {isResolved ? "Resolved" : "Action Required"}
        </span>

        {!isResolved ? (
          <div className="flex items-center gap-2">
            {onResolve && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onResolve(id)}
                className="text-xs"
              >
                Acknowledge
              </Button>
            )}
            {onAction && (
              <Button
                variant={isCritical ? "danger" : "primary"}
                size="sm"
                onClick={() => onAction(insight)}
                className="text-xs font-bold"
              >
                {actionLabel || "Review Action"}
              </Button>
            )}
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs text-[#3E8368] font-bold">
            <CheckCircle2 className="w-4 h-4" /> Resolved
          </span>
        )}
      </div>
    </div>
  );
}
