import React, { useState, useRef, useEffect } from "react";
import { Bell, CheckCheck, AlertTriangle, Clock, CheckCircle2, X } from "lucide-react";
import { useNotification } from "../../context/NotificationContext";

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-[#66716A] hover:text-[#1B2420] hover:bg-black/5 transition-colors cursor-pointer"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#BE5238] text-[10px] font-bold text-white shadow-xs">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl border border-[#E4E1D3] shadow-xl z-50 overflow-hidden animate-fade-in">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#E4E1D3] bg-[#FAFAF7]">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-[#1B2420]">Notifications</h4>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F6E0D7] text-[#BE5238]">
                  {unreadCount} new
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-xs text-[#24503F] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" /> Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[#E4E1D3]/50 df-scrollbar">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#9AA39C]">No notifications yet</div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markAsRead(n.id)}
                  className={`p-3.5 transition-colors cursor-pointer flex gap-3 ${
                    n.read ? "bg-white opacity-70" : "bg-[#FAFAF7]"
                  } hover:bg-black/5`}
                >
                  <div className="mt-0.5">
                    {n.type === "DANGER" && (
                      <span className="p-1.5 rounded-lg bg-[#F6E0D7] text-[#BE5238] block">
                        <AlertTriangle className="w-4 h-4" />
                      </span>
                    )}
                    {n.type === "WARNING" && (
                      <span className="p-1.5 rounded-lg bg-[#FEF3C7] text-[#D97706] block">
                        <Clock className="w-4 h-4" />
                      </span>
                    )}
                    {n.type === "SUCCESS" && (
                      <span className="p-1.5 rounded-lg bg-[#DEEEE4] text-[#3E8368] block">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-xs font-bold text-[#1B2420] truncate">
                        {n.title}
                      </span>
                      <span className="text-[10px] text-[#9AA39C] font-mono shrink-0">
                        {n.time}
                      </span>
                    </div>
                    <p className="text-xs text-[#66716A] line-clamp-2 leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
