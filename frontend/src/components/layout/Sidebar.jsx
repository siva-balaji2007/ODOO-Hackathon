import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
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
  Settings,
  Bell,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useIntelligence } from "../../context/IntelligenceContext";
import { useNotification } from "../../context/NotificationContext";

export function Sidebar({ isMobileOpen, setIsMobileOpen }) {
  const { user, role, isHr, isAdmin, logout } = useAuth();
  const { pendingCount } = useIntelligence();
  const { unreadCount } = useNotification();
  const location = useLocation();
  const navigate = useNavigate();

  const employeeNavItems = [
    { path: "/employee/dashboard", label: "Dashboard", icon: LayoutGrid },
    { path: "/employee/attendance", label: "Attendance", icon: Clock },
    { path: "/employee/leave", label: "Leave Requests", icon: CalendarDays },
    { path: "/employee/salary", label: "My Salary", icon: Wallet },
    { path: "/employee/notifications", label: "Notifications", icon: Bell, badge: unreadCount > 0 ? unreadCount : null },
    { path: "/employee/profile", label: "My Profile", icon: User },
  ];

  const hrNavItems = [
    { path: "/hr/dashboard", label: "Control Center", icon: LayoutGrid },
    { path: "/hr/intelligence", label: "Operational Insights", icon: ShieldAlert, badge: pendingCount > 0 ? pendingCount : null },
    { path: "/hr/employees", label: "Employee Directory", icon: Users },
    { path: "/hr/attendance", label: "Workforce Attendance", icon: Clock },
    { path: "/hr/leave", label: "Leave Management", icon: FileCheck },
    { path: "/hr/payroll", label: "Payroll Review", icon: DollarSign },
    { path: "/hr/notifications", label: "Notifications", icon: Bell, badge: unreadCount > 0 ? unreadCount : null },
  ];

  const adminNavItems = [
    { path: "/admin/dashboard", label: "Admin Console", icon: LayoutGrid },
    { path: "/admin/hr-users", label: "HR Account Provisioning", icon: UserPlus },
    { path: "/admin/intelligence", label: "Operational Insights", icon: ShieldAlert, badge: pendingCount > 0 ? pendingCount : null },
    { path: "/admin/employees", label: "Employee Directory", icon: Users },
    { path: "/admin/attendance", label: "Workforce Attendance", icon: Clock },
    { path: "/admin/leave", label: "Leave Management", icon: FileCheck },
    { path: "/admin/payroll", label: "Payroll Review", icon: DollarSign },
    { path: "/admin/settings", label: "Workspace Settings", icon: Settings },
  ];

  const navItems = isAdmin ? adminNavItems : isHr ? hrNavItems : employeeNavItems;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#0F172A] text-white flex flex-col justify-between transition-transform duration-200 ease-in-out border-r border-[#1E293B] ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 border-b border-[#1E293B] flex items-center justify-between">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-black text-lg shadow-md">
                D
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-tight block leading-none">
                  DAYFLOW
                </span>
                <span className="text-[10px] text-[#818CF8] font-bold uppercase tracking-wider block mt-0.5">
                  {role} Portal
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1 mt-2">
            <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
              Navigation Menu
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white font-bold shadow-md"
                      : "text-[#94A3B8] hover:bg-[#1E293B] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-[#64748B]"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EF4444] text-white animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-[#1E293B] bg-[#090D16]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
                {(user?.name || user?.email || "U")[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white truncate">{user?.name || user?.email?.split("@")[0] || "User"}</p>
                <p className="text-[10px] text-[#94A3B8] truncate font-mono">{user?.employeeId || user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-[#64748B] hover:text-[#EF4444] hover:bg-[#EF4444]/10 transition-colors cursor-pointer"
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
