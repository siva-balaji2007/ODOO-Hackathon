import React from "react";

export function SummaryKpiCard({ title, value, subtitle, icon: Icon, trend, color = "default" }) {
  const colorMap = {
    default: "bg-[#24503F]/10 text-[#24503F]",
    success: "bg-[#DEEEE4] text-[#3E8368]",
    warning: "bg-[#FEF3C7] text-[#D97706]",
    danger: "bg-[#F6E0D7] text-[#BE5238]",
    info: "bg-[#DBEAFE] text-[#1D4ED8]",
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4E1D3] p-5 shadow-xs flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#66716A]">
          {title}
        </span>
        {Icon && (
          <span className={`p-2 rounded-xl ${colorMap[color] || colorMap.default}`}>
            <Icon className="w-4 h-4" />
          </span>
        )}
      </div>

      <div className="mt-3 mb-1">
        <div className="text-2xl font-bold text-[#1B2420] tracking-tight">{value}</div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#66716A]">
        <span>{subtitle}</span>
        {trend && <span className="font-semibold">{trend}</span>}
      </div>
    </div>
  );
}
