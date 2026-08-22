import React from "react";
import {
  LayoutGrid,
  Clock,
  CalendarDays,
  Wallet,
  User,
  Users,
  ShieldAlert,
  FileCheck,
  DollarSign,
  LogOut,
  Sparkles,
  ArrowRightLeft,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function Sidebar({ activeNav, setActiveNav, isMobileOpen, setIsMobileOpen }) {
  const { user, role, switchRole, logout } = useAuth();

  const isHr = role === "HR" || role === "Admin";

  const employeeNavItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "attendance", label: "Attendance", icon: Clock },
    { id: "leave", label: "Leave Requests", icon: CalendarDays },
    { id: "salary", label: "My Salary", icon: Wallet },
    { id: "profile", label: "My Profile", icon: User },
  ];

  const hrNavItems = [
    { id: "hr-dashboard", label: "Control Center", icon: LayoutGrid },
    { id: "hr-insights", label: "Operational Insights", icon: ShieldAlert, badge: "7" },
    { id: "hr-directory", label: "Employee Directory", icon: Users },
    { id: "hr-attendance", label: "Workforce Attendance", icon: Clock },
    { id: "hr-leave", label: "Leave Management", icon: FileCheck },
    { id: "hr-payroll", label: "Payroll Review", icon: DollarSign },
  ];

  const navItems = isHr ? hrNavItems : employeeNavItems;

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-[#E4E1D3] flex flex-col justify-between transition-transform duration-200 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 border-b border-[#E4E1D3] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#24503F] to-[#3E8368] flex items-center justify-center text-white font-bold text-lg shadow-xs">
                D
              </div>
              <div>
                <span className="font-bold text-lg text-[#1B2420] tracking-tight block leading-none">
                  DAYFLOW
                </span>
                <span className="text-[10px] text-[#66716A] font-semibold uppercase tracking-wider block mt-0.5">
                  {role} Portal
                </span>
              </div>
            </div>
          </div>

          {/* Quick Persona Switcher for Hackathon Demo */}
          <div className="p-3 mx-3 my-3 bg-[#FAFAF7] rounded-xl border border-[#E4E1D3]">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#66716A] mb-1.5">
              <span>DEMO PERSONA</span>
              <Sparkles className="w-3 h-3 text-[#E7A93B]" />
            </div>
            <button
              onClick={() => switchRole(isHr ? "Employee" : "HR")}
              className="w-full py-1.5 px-2 bg-white hover:bg-black/5 text-[#24503F] border border-[#E4E1D3] rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              Switch to {isHr ? "Employee View" : "HR Control Center"}
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9AA39C]">
              Navigation
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setIsMobileOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#DFEAE3] text-[#143024] font-bold shadow-2xs"
                      : "text-[#66716A] hover:bg-[#FAFAF7] hover:text-[#1B2420]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-[#24503F]" : "text-[#9AA39C]"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#BE5238] text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-[#E4E1D3] bg-[#FAFAF7]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#24503F] text-white flex items-center justify-center font-bold text-xs shrink-0">
                {user?.name ? user.name.split(" ").map(n => n[0]).join("") : "U"}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#1B2420] truncate">{user?.name || "User"}</p>
                <p className="text-[10px] text-[#66716A] truncate">{user?.dept || user?.role}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="p-1.5 rounded-lg text-[#9AA39C] hover:text-[#BE5238] hover:bg-[#F6E0D7] transition-colors cursor-pointer"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
