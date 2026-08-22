import React from "react";
import { AlertTriangle, Users, Calendar, Check, X } from "lucide-react";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

export function LeaveImpactCard({ request, onApprove, onReject }) {
  if (!request) return null;

  const {
    id,
    employeeName,
    department,
    leaveType,
    startDate,
    endDate,
    days,
    reason,
    teamAvailability = 62.5,
    availableCount = 5,
    totalTeamCount = 8,
    status = "Pending",
  } = request;

  const isHighImpact = teamAvailability < 50;

  return (
    <div className="bg-white rounded-2xl border border-[#E4E1D3] p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#E4E1D3] pb-3 mb-4">
        <div>
          <h4 className="text-base font-bold text-[#1B2420]">{employeeName}</h4>
          <p className="text-xs text-[#66716A]">{department}</p>
        </div>
        <Badge status={status}>{status}</Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#1B2420]">
          <Calendar className="w-4 h-4 text-[#24503F]" />
          <span>
            {startDate} — {endDate}
          </span>
          <span className="text-[#66716A] font-normal">
            ({leaveType} · {days} {days === 1 ? "day" : "days"})
          </span>
        </div>
        {reason && (
          <p className="text-xs text-[#66716A] italic bg-[#FAFAF7] p-2.5 rounded-lg border border-[#E4E1D3]/60">
            "{reason}"
          </p>
        )}
      </div>

      <div className="pt-3 border-t border-[#E4E1D3] space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-[#66716A] uppercase tracking-wider text-[10px]">
            Team Availability Impact
          </span>
          <span className={isHighImpact ? "text-[#BE5238] font-bold" : "text-[#1B2420]"}>
            {teamAvailability}%
          </span>
        </div>

        {/* Availability Bar */}
        <div className="w-full h-3 bg-[#E4E1D3] rounded-full overflow-hidden flex">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isHighImpact ? "bg-[#BE5238]" : "bg-[#24503F]"
            }`}
            style={{ width: `${teamAvailability}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs text-[#66716A]">
          <span>
            {availableCount} of {totalTeamCount} employees available
          </span>

          <span
            className={`inline-flex items-center gap-1 font-semibold text-[11px] px-2 py-0.5 rounded-md ${
              isHighImpact
                ? "bg-[#F6E0D7] text-[#BE5238]"
                : "bg-[#FEF3C7] text-[#D97706]"
            }`}
          >
            <AlertTriangle className="w-3 h-3" />
            {isHighImpact ? "HIGH OPERATIONAL IMPACT" : "Medium operational impact"}
          </span>
        </div>
      </div>

      {status === "Pending" && (
        <div className="flex items-center justify-end gap-2.5 mt-5 pt-3 border-t border-[#E4E1D3]/60">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onReject(id)}
            className="text-[#BE5238] hover:bg-[#F6E0D7]"
          >
            <X className="w-4 h-4 mr-1" /> Reject
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onApprove(id)}
          >
            <Check className="w-4 h-4 mr-1" /> Approve
          </Button>
        </div>
      )}
    </div>
  );
}
