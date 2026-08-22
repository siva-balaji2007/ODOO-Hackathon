import React from "react";
import { Menu, Search } from "lucide-react";
import { NotificationCenter } from "../notifications/NotificationCenter";
import { useAuth } from "../../context/AuthContext";

export function Header({ title, onMobileMenuToggle }) {
  const { user, role } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-[#E4E1D3] px-4 lg:px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="p-2 rounded-xl text-[#66716A] hover:bg-black/5 lg:hidden cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base lg:text-lg font-bold text-[#1B2420] tracking-tight">{title}</h1>
          <p className="text-[11px] text-[#66716A] hidden sm:block">
            DAYFLOW Enterprise HRMS Platform
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Search Bar Placeholder */}
        <div className="relative hidden md:block w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA39C]" />
          <input
            type="text"
            placeholder="Search employees, records..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] placeholder-[#9AA39C] focus:outline-none focus:border-[#24503F]"
          />
        </div>

        {/* Notifications Dropdown */}
        <NotificationCenter />

        {/* User Pill */}
        <div className="flex items-center gap-2 pl-3 border-l border-[#E4E1D3]">
          <div className="w-8 h-8 rounded-full bg-[#DFEAE3] text-[#143024] font-bold text-xs flex items-center justify-center border border-[#24503F]/20">
            {user?.name ? user.name.split(" ").map((n) => n[0]).join("") : "U"}
          </div>
          <div className="hidden md:block text-left">
            <span className="text-xs font-bold text-[#1B2420] block leading-tight">
              {user?.name}
            </span>
            <span className="text-[10px] text-[#24503F] font-semibold block">
              {role}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
