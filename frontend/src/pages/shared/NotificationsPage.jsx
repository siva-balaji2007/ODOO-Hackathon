import React, { useState } from "react";
import { Bell, CheckCheck, AlertTriangle, Clock, CheckCircle2, Filter, Layers, ArrowRight } from "lucide-react";
import { useNotification } from "../../context/NotificationContext";
import { Button } from "../../components/ui/Button";

export function NotificationsPage({ onNavigate }) {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const [severityFilter, setSeverityFilter] = useState("All");

  const filtered = notifications.filter((n) => {
    if (severityFilter === "All") return true;
    return (n.severity || n.type)?.toUpperCase() === severityFilter.toUpperCase();
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-[#1B2420]">Notifications & Alerts</h1>
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F6E0D7] text-[#BE5238]">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <p className="text-xs text-[#66716A] mt-0.5">
            Operational alerts, status updates, and actionable workforce triggers.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={markAllAsRead}
            className="text-xs"
          >
            <CheckCheck className="w-3.5 h-3.5 mr-1" /> Mark All as Read
          </Button>
        )}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 bg-white p-3 rounded-2xl border border-[#E4E1D3]">
        <Filter className="w-4 h-4 text-[#66716A]" />
        <span className="text-xs font-bold text-[#66716A] uppercase mr-2">Severity:</span>
        {["All", "CRITICAL", "HIGH", "MEDIUM", "LOW"].map((sev) => (
          <button
            key={sev}
            onClick={() => setSeverityFilter(sev)}
            className={`py-1 px-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              severityFilter === sev
                ? "bg-[#24503F] text-white"
                : "bg-[#FAFAF7] text-[#66716A] hover:bg-black/5"
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] divide-y divide-[#E4E1D3]/60 overflow-hidden shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-xs text-[#66716A]">
            No notifications matching current filter.
          </div>
        ) : (
          filtered.map((n) => {
            const isCrit = (n.severity || n.type) === "CRITICAL" || (n.severity || n.type) === "DANGER";
            const isHigh = (n.severity || n.type) === "HIGH" || (n.severity || n.type) === "WARNING";

            return (
              <div
                key={n.id}
                onClick={() => markAsRead(n.id)}
                className={`p-5 transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  n.read ? "bg-white opacity-70" : "bg-[#FAFAF7]"
                } hover:bg-black/5`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 shrink-0">
                    {isCrit ? (
                      <span className="p-2 rounded-xl bg-[#F6E0D7] text-[#BE5238] block shadow-2xs">
                        <AlertTriangle className="w-4 h-4" />
                      </span>
                    ) : isHigh ? (
                      <span className="p-2 rounded-xl bg-[#FEF3C7] text-[#D97706] block shadow-2xs">
                        <Clock className="w-4 h-4" />
                      </span>
                    ) : (
                      <span className="p-2 rounded-xl bg-[#DFEAE3] text-[#24503F] block shadow-2xs">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1B2420]">{n.title}</span>
                      <span className="text-[10px] font-semibold text-[#66716A] bg-white px-2 py-0.5 rounded border border-[#E4E1D3]">
                        {n.category || "System"}
                      </span>
                      <span className="text-[10px] text-[#9AA39C] font-mono">
                        {n.time || "Recent"}
                      </span>
                    </div>
                    <p className="text-xs text-[#66716A] leading-relaxed max-w-2xl">
                      {n.message}
                    </p>
                  </div>
                </div>

                {n.actionRoute && onNavigate && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (n.actionRoute.includes("leave")) onNavigate("hr-leave");
                      else if (n.actionRoute.includes("payroll")) onNavigate("hr-payroll");
                      else if (n.actionRoute.includes("attendance")) onNavigate("hr-attendance");
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#24503F] bg-white border border-[#E4E1D3] hover:bg-[#DFEAE3] shrink-0 inline-flex items-center gap-1 transition-colors"
                  >
                    View Details <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
