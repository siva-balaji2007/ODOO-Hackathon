import React from "react";
import { AlertTriangle, Clock, Users, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/Button";

export function InsightCard({ insight, onAction, onResolve }) {
  const {
    type,
    severity,
    title,
    description,
    previousValue,
    currentValue,
    targetEmployee,
    targetTeam,
    status,
    time,
  } = insight;

  const isPayroll = type === "PAYROLL_VARIANCE";
  const isAttendance = type === "ATTENDANCE_ANOMALY";
  const isLeave = type === "LEAVE_RISK";

  const isResolved = status === "Resolved";

  return (
    <div
      className={`p-5 rounded-2xl border transition-all duration-150 ${
        isResolved
          ? "bg-[#FAFAF7] border-[#E4E1D3] opacity-60"
          : isPayroll
          ? "bg-white border-[#BE5238]/30 shadow-xs"
          : isAttendance
          ? "bg-white border-[#D97706]/30 shadow-xs"
          : "bg-white border-[#1D4ED8]/30 shadow-xs"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          {isPayroll && (
            <span className="p-1.5 rounded-lg bg-[#F6E0D7] text-[#BE5238]">
              <AlertTriangle className="w-4 h-4" />
            </span>
          )}
          {isAttendance && (
            <span className="p-1.5 rounded-lg bg-[#FEF3C7] text-[#D97706]">
              <Clock className="w-4 h-4" />
            </span>
          )}
          {isLeave && (
            <span className="p-1.5 rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
              <Users className="w-4 h-4" />
            </span>
          )}

          <span
            className={`text-xs font-bold uppercase tracking-wider ${
              isPayroll
                ? "text-[#BE5238]"
                : isAttendance
                ? "text-[#D97706]"
                : "text-[#1D4ED8]"
            }`}
          >
            {title}
          </span>
        </div>

        <span className="text-xs text-[#9AA39C] font-medium">{time}</span>
      </div>

      <p className="text-sm font-semibold text-[#1B2420] mb-2">{description}</p>

      {isPayroll && previousValue && currentValue && (
        <div className="flex items-center gap-4 py-2 px-3 bg-[#FAFAF7] rounded-xl border border-[#E4E1D3] text-xs mb-3">
          <div>
            <span className="text-[#66716A] block">Previous</span>
            <span className="font-semibold text-[#1B2420]">{previousValue}</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#BE5238]" />
          <div>
            <span className="text-[#66716A] block">Current</span>
            <span className="font-bold text-[#BE5238]">{currentValue}</span>
          </div>
        </div>
      )}

      {isLeave && insight.teamAvailability && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-[#66716A] mb-1">
            <span>Team Availability</span>
            <span className="font-semibold text-[#1B2420]">
              {insight.teamAvailability}%
            </span>
          </div>
          <div className="w-full h-2 bg-[#E4E1D3] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${
                insight.teamAvailability < 50 ? "bg-[#BE5238]" : "bg-[#D97706]"
              }`}
              style={{ width: `${insight.teamAvailability}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#E4E1D3]/60">
        <span className="text-xs font-medium text-[#66716A]">
          Status: <strong className="text-[#1B2420]">{status}</strong>
        </span>

        {!isResolved ? (
          <div className="flex items-center gap-2">
            {onResolve && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onResolve(insight.id)}
              >
                Acknowledge
              </Button>
            )}
            {onAction && (
              <Button
                variant={isPayroll ? "danger" : "secondary"}
                size="sm"
                onClick={() => onAction(insight)}
              >
                Review
              </Button>
            )}
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs text-[#3E8368] font-semibold">
            <CheckCircle2 className="w-4 h-4" /> Resolved
          </span>
        )}
      </div>
    </div>
  );
}
