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
  Settings,
  Bell,
  Activity,
  Layers,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useIntelligence } from "../../context/IntelligenceContext";
import { useNotification } from "../../context/NotificationContext";

export function Sidebar({ activeNav, setActiveNav, isMobileOpen, setIsMobileOpen }) {
  const { user, role, isHr, isAdmin, switchRolePreset, logout } = useAuth();
  const { pendingCount } = useIntelligence();
  const { unreadCount } = useNotification();

  const employeeNavItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "attendance", label: "Attendance", icon: Clock },
    { id: "leave", label: "Leave Requests", icon: CalendarDays },
    { id: "salary", label: "My Salary", icon: Wallet },
    { id: "notifications", label: "Notifications", icon: Bell, badge: unreadCount > 0 ? unreadCount : null },
    { id: "profile", label: "My Profile", icon: User },
  ];

  const hrNavItems = [
    { id: "hr-dashboard", label: "Control Center", icon: LayoutGrid },
    { id: "hr-insights", label: "Operational Insights", icon: ShieldAlert, badge: pendingCount > 0 ? pendingCount : null },
    { id: "hr-directory", label: "Employee Directory", icon: Users },
    { id: "hr-attendance", label: "Workforce Attendance", icon: Clock },
    { id: "hr-leave", label: "Leave Management", icon: FileCheck },
    { id: "hr-payroll", label: "Payroll Review", icon: DollarSign },
    { id: "hr-notifications", label: "Notifications", icon: Bell, badge: unreadCount > 0 ? unreadCount : null },
  ];

  const adminNavItems = [
    { id: "admin-dashboard", label: "Admin Console", icon: LayoutGrid },
    { id: "hr-insights", label: "Operational Insights", icon: ShieldAlert, badge: pendingCount > 0 ? pendingCount : null },
    { id: "hr-directory", label: "Employee Directory", icon: Users },
    { id: "hr-attendance", label: "Workforce Attendance", icon: Clock },
    { id: "hr-leave", label: "Leave Management", icon: FileCheck },
    { id: "hr-payroll", label: "Payroll Review", icon: DollarSign },
    { id: "admin-settings", label: "Workspace Settings", icon: Settings },
  ];

  const navItems = isAdmin ? adminNavItems : isHr ? hrNavItems : employeeNavItems;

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
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#24503F] to-[#3E8368] flex items-center justify-center text-white font-black text-lg shadow-xs">
                D
              </div>
              <div>
                <span className="font-black text-lg text-[#1B2420] tracking-tight block leading-none">
                  DAYFLOW
                </span>
                <span className="text-[10px] text-[#66716A] font-semibold uppercase tracking-wider block mt-0.5">
                  {role} Portal
                </span>
              </div>
            </div>
          </div>

          {/* Quick Persona Switcher for Hackathon Live Demo */}
          <div className="p-3 mx-3 my-3 bg-[#FAFAF7] rounded-xl border border-[#E4E1D3]">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#66716A] mb-1.5">
              <span>DEMO PERSONA SWITCH</span>
              <Sparkles className="w-3 h-3 text-[#E7A93B]" />
            </div>
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => {
                  switchRolePreset("employee");
                  setActiveNav("dashboard");
                }}
                className={`py-1 px-1.5 rounded-lg text-[10px] font-bold text-center transition-all cursor-pointer ${
                  !isHr
                    ? "bg-[#24503F] text-white shadow-2xs"
                    : "bg-white text-[#66716A] hover:bg-[#E4E1D3]/50 border border-[#E4E1D3]"
                }`}
              >
                Employee
              </button>
              <button
                onClick={() => {
                  switchRolePreset("hr");
                  setActiveNav("hr-dashboard");
                }}
                className={`py-1 px-1.5 rounded-lg text-[10px] font-bold text-center transition-all cursor-pointer ${
                  isHr && !isAdmin
                    ? "bg-[#24503F] text-white shadow-2xs"
                    : "bg-white text-[#66716A] hover:bg-[#E4E1D3]/50 border border-[#E4E1D3]"
                }`}
              >
                HR Lead
              </button>
              <button
                onClick={() => {
                  switchRolePreset("admin");
                  setActiveNav("admin-dashboard");
                }}
                className={`py-1 px-1.5 rounded-lg text-[10px] font-bold text-center transition-all cursor-pointer ${
                  isAdmin
                    ? "bg-[#24503F] text-white shadow-2xs"
                    : "bg-white text-[#66716A] hover:bg-[#E4E1D3]/50 border border-[#E4E1D3]"
                }`}
              >
                Admin
              </button>
            </div>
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
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#BE5238] text-white animate-pulse">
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
                {(user?.name || user?.firstName || "U")[0]}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#1B2420] truncate">{user?.name || "User"}</p>
                <p className="text-[10px] text-[#66716A] truncate font-mono">{user?.employeeId || user?.role}</p>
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
