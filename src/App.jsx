import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import { IntelligenceProvider } from "./context/IntelligenceContext";

import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";

import { PageLayout } from "./components/layout/PageLayout";

import { EmployeeDashboard } from "./pages/employee/EmployeeDashboard";
import { EmployeeAttendance } from "./pages/employee/EmployeeAttendance";
import { EmployeeLeave } from "./pages/employee/EmployeeLeave";
import { EmployeeSalary } from "./pages/employee/EmployeeSalary";
import { EmployeeProfile } from "./pages/employee/EmployeeProfile";

import { HrDashboard } from "./pages/hr/HrDashboard";
import { HrAttendance } from "./pages/hr/HrAttendance";
import { HrLeaveManagement } from "./pages/hr/HrLeaveManagement";
import { HrPayroll } from "./pages/hr/HrPayroll";
import { HrInsights } from "./pages/hr/HrInsights";
import { HrEmployeeDirectory } from "./pages/hr/HrEmployeeDirectory";

/* Global Inter Font & Custom Utility CSS */
function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

      body {
        font-family: 'Inter', sans-serif;
        background-color: #FAFAF7;
        color: #1B2420;
        margin: 0;
        padding: 0;
      }
      .font-mono {
        font-family: 'IBM Plex Mono', monospace;
      }
      .df-scrollbar::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      .df-scrollbar::-webkit-scrollbar-thumb {
        background: #E4E1D3;
        border-radius: 10px;
      }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in {
        animation: fadeIn 0.2s ease-out forwards;
      }
    `}</style>
  );
}

function MainApp() {
  const { isAuthenticated, role } = useAuth();
  const [authView, setAuthView] = useState("login"); // login | register
  const [activeNav, setActiveNav] = useState("dashboard");

  // Keep navigation consistent when role changes
  useEffect(() => {
    if (role === "HR" || role === "Admin") {
      if (!activeNav.startsWith("hr-")) {
        setActiveNav("hr-dashboard");
      }
    } else {
      if (activeNav.startsWith("hr-")) {
        setActiveNav("dashboard");
      }
    }
  }, [role]);

  if (!isAuthenticated) {
    if (authView === "register") {
      return <Register onNavigateLogin={() => setAuthView("login")} />;
    }
    return <Login onNavigateRegister={() => setAuthView("register")} />;
  }

  const isHr = role === "HR" || role === "Admin";

  const navTitles = {
    dashboard: "Employee Workday Dashboard",
    attendance: "Attendance & Time Tracking",
    leave: "Leave Management & Balances",
    salary: "Compensation & Monthly Salary",
    profile: "Employee Profile & Settings",
    "hr-dashboard": "HR Operational Control Center",
    "hr-insights": "Operational Intelligence Feed",
    "hr-directory": "Employee Roster & Directory",
    "hr-attendance": "Workforce Attendance Monitoring",
    "hr-leave": "Leave Requests & Team Impact",
    "hr-payroll": "Payroll Review & Variance Flags",
  };

  return (
    <PageLayout
      activeNav={activeNav}
      setActiveNav={setActiveNav}
      title={navTitles[activeNav] || "DAYFLOW Portal"}
    >
      <div className="animate-fade-in">
        {/* Employee Persona Views */}
        {!isHr && (
          <>
            {activeNav === "dashboard" && <EmployeeDashboard onNavigate={setActiveNav} />}
            {activeNav === "attendance" && <EmployeeAttendance />}
            {activeNav === "leave" && <EmployeeLeave />}
            {activeNav === "salary" && <EmployeeSalary />}
            {activeNav === "profile" && <EmployeeProfile />}
          </>
        )}

        {/* HR / Admin Persona Views */}
        {isHr && (
          <>
            {activeNav === "hr-dashboard" && <HrDashboard onNavigate={setActiveNav} />}
            {activeNav === "hr-insights" && <HrInsights onNavigate={setActiveNav} />}
            {activeNav === "hr-directory" && <HrEmployeeDirectory />}
            {activeNav === "hr-attendance" && <HrAttendance />}
            {activeNav === "hr-leave" && <HrLeaveManagement />}
            {activeNav === "hr-payroll" && <HrPayroll />}
          </>
        )}
      </div>
    </PageLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <IntelligenceProvider>
          <GlobalStyle />
          <MainApp />
        </IntelligenceProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}