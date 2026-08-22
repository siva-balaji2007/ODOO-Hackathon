import React from "react";
import { Menu, Search } from "lucide-react";
import { NotificationCenter } from "../notifications/NotificationCenter";
import { useAuth } from "../../context/AuthContext";

export function Header({ title, onMobileMenuToggle }) {
  const { user, role } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-[#E2E8F0] px-4 lg:px-8 flex items-center justify-between sticky top-0 z-20 shadow-xs">
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="p-2 rounded-xl text-[#64748B] hover:bg-[#F8FAFC] lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base lg:text-lg font-bold text-[#0F172A] tracking-tight">{title}</h1>
          <p className="text-[11px] text-[#64748B] hidden sm:block">
            DAYFLOW Enterprise HRMS Platform
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Search Bar */}
        <div className="relative hidden md:block w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search employees, records..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#4F46E5]"
          />
        </div>

        {/* Notifications Dropdown */}
        <NotificationCenter />

        {/* User Pill */}
        <div className="flex items-center gap-2 pl-3 border-l border-[#E2E8F0]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] text-white font-bold text-xs flex items-center justify-center shadow-xs">
            {user?.name ? user.name.split(" ").map((n) => n[0]).join("") : "U"}
          </div>
          <div className="hidden md:block text-left">
            <span className="text-xs font-bold text-[#0F172A] block leading-tight">
              {user?.name || user?.email?.split("@")[0] || "User"}
            </span>
            <span className="text-[10px] text-[#4F46E5] font-semibold block">
              {role}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
