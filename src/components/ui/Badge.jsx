import React from "react";

export function Badge({ children, status, variant, className = "" }) {
  const map = {
    Present: { bg: "#DEEEE4", fg: "#3E8368" },
    Approved: { bg: "#DEEEE4", fg: "#3E8368" },
    Healthy: { bg: "#DEEEE4", fg: "#3E8368" },
    Success: { bg: "#DEEEE4", fg: "#3E8368" },
    
    Late: { bg: "#FEF3C7", fg: "#D97706" },
    Pending: { bg: "#F3F4F6", fg: "#4B5563" },
    Warning: { bg: "#FEF3C7", fg: "#D97706" },
    "Half-day": { bg: "#FEF3C7", fg: "#D97706" },
    "Review Required": { bg: "#FEF3C7", fg: "#D97706" },
    
    Absent: { bg: "#F6E0D7", fg: "#BE5238" },
    Rejected: { bg: "#F6E0D7", fg: "#BE5238" },
    Danger: { bg: "#F6E0D7", fg: "#BE5238" },
    "High Risk": { bg: "#F6E0D7", fg: "#BE5238" },
    
    Leave: { bg: "#DFEAE3", fg: "#24503F" },
    Info: { bg: "#DBEAFE", fg: "#1D4ED8" },
    Normal: { bg: "#F3F4F6", fg: "#374151" },
  };

  const key = status || variant || "Pending";
  const c = map[key] || { bg: "#F3F4F6", fg: "#4B5563" };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${className}`}
      style={{ backgroundColor: c.bg, color: c.fg }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c.fg }} />
      {children || status}
    </span>
  );
}
