import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import { IntelligenceProvider } from "./context/IntelligenceContext";
import { ToastContainer } from "./components/ui/Toast";

// Public Pages
import { LandingPage } from "./pages/public/LandingPage";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";
import { Unauthorized403 } from "./pages/public/Unauthorized403";
import { NotFound404 } from "./pages/public/NotFound404";

// Layout
import { PageLayout } from "./components/layout/PageLayout";

// Employee Pages
import { EmployeeDashboard } from "./pages/employee/EmployeeDashboard";
import { EmployeeAttendance } from "./pages/employee/EmployeeAttendance";
import { EmployeeLeave } from "./pages/employee/EmployeeLeave";
import { EmployeeSalary } from "./pages/employee/EmployeeSalary";
import { EmployeeProfile } from "./pages/employee/EmployeeProfile";

// HR Pages
import { HrDashboard } from "./pages/hr/HrDashboard";
import { HrAttendance } from "./pages/hr/HrAttendance";
import { HrLeaveManagement } from "./pages/hr/HrLeaveManagement";
import { HrPayroll } from "./pages/hr/HrPayroll";
import { HrInsights } from "./pages/hr/HrInsights";
import { HrEmployeeDirectory } from "./pages/hr/HrEmployeeDirectory";

// Admin Pages
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { AdminSettings } from "./pages/admin/AdminSettings";

// Shared Pages
import { NotificationsPage } from "./pages/shared/NotificationsPage";

/* Global Inter Font & Custom Utility CSS */
function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');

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
  const { isAuthenticated, role, isHr, isAdmin, isEmployee } = useAuth();
  const [publicView, setPublicView] = useState("landing"); // landing | login | register
  const [activeNav, setActiveNav] = useState("dashboard");

  // Keep navigation synchronized when role changes
  useEffect(() => {
    if (isAdmin) {
      if (!activeNav.startsWith("admin-") && !activeNav.startsWith("hr-")) {
        setActiveNav("admin-dashboard");
      }
    } else if (isHr) {
      if (!activeNav.startsWith("hr-")) {
        setActiveNav("hr-dashboard");
      }
    } else {
      if (activeNav.startsWith("hr-") || activeNav.startsWith("admin-")) {
        setActiveNav("dashboard");
      }
    }
  }, [role, isHr, isAdmin]);

  // Unauthenticated Public Flow
  if (!isAuthenticated) {
    if (publicView === "login") {
      return (
        <Login
          onNavigateRegister={() => setPublicView("register")}
          onNavigateLanding={() => setPublicView("landing")}
        />
      );
    }
    if (publicView === "register") {
      return (
        <Register
          onNavigateLogin={() => setPublicView("login")}
          onNavigateLanding={() => setPublicView("landing")}
        />
      );
    }
    return (
      <LandingPage
        onNavigateLogin={() => setPublicView("login")}
        onNavigateSignup={() => setPublicView("register")}
        onEnterApp={() => setPublicView("login")}
      />
    );
  }

  // Navigation Title Mapping
  const navTitles = {
    dashboard: "Employee Workday Dashboard",
    attendance: "Attendance & Time Tracking",
    leave: "Leave Management & Accruals",
    salary: "Compensation & Monthly Salary",
    notifications: "My Notifications",
    profile: "Employee Profile & Settings",
    "hr-dashboard": "HR Operational Control Center",
    "hr-insights": "Operational Intelligence Feed",
    "hr-directory": "Workforce Directory",
    "hr-attendance": "Workforce Attendance Monitoring",
    "hr-leave": "Leave Management & Capacity",
    "hr-payroll": "Payroll Operations & Variance Queue",
    "hr-notifications": "HR Operational Alerts",
    "admin-dashboard": "Enterprise Admin Console",
    "admin-settings": "Workspace Settings",
  };

  // Role Guard Check
  const isAccessingHrOrAdmin = activeNav.startsWith("hr-") || activeNav.startsWith("admin-");
  if (isEmployee && isAccessingHrOrAdmin) {
    return <Unauthorized403 onNavigateHome={() => setActiveNav("dashboard")} />;
  }

  return (
    <PageLayout
      activeNav={activeNav}
      setActiveNav={setActiveNav}
      title={navTitles[activeNav] || "DAYFLOW Portal"}
    >
      <div className="animate-fade-in">
        {/* EMPLOYEE PORTAL VIEWS */}
        {isEmployee && (
          <>
            {activeNav === "dashboard" && <EmployeeDashboard onNavigate={setActiveNav} />}
            {activeNav === "attendance" && <EmployeeAttendance />}
            {activeNav === "leave" && <EmployeeLeave />}
            {activeNav === "salary" && <EmployeeSalary />}
            {activeNav === "notifications" && <NotificationsPage onNavigate={setActiveNav} />}
            {activeNav === "profile" && <EmployeeProfile />}
          </>
        )}

        {/* HR CONTROL CENTER VIEWS */}
        {isHr && !isAdmin && (
          <>
            {activeNav === "hr-dashboard" && <HrDashboard onNavigate={setActiveNav} />}
            {activeNav === "hr-insights" && <HrInsights onNavigate={setActiveNav} />}
            {activeNav === "hr-directory" && <HrEmployeeDirectory />}
            {activeNav === "hr-attendance" && <HrAttendance />}
            {activeNav === "hr-leave" && <HrLeaveManagement />}
            {activeNav === "hr-payroll" && <HrPayroll />}
            {activeNav === "hr-notifications" && <NotificationsPage onNavigate={setActiveNav} />}
          </>
        )}

        {/* ADMIN CONSOLE VIEWS */}
        {isAdmin && (
          <>
            {activeNav === "admin-dashboard" && <AdminDashboard onNavigate={setActiveNav} />}
            {activeNav === "hr-insights" && <HrInsights onNavigate={setActiveNav} />}
            {activeNav === "hr-directory" && <HrEmployeeDirectory />}
            {activeNav === "hr-attendance" && <HrAttendance />}
            {activeNav === "hr-leave" && <HrLeaveManagement />}
            {activeNav === "hr-payroll" && <HrPayroll />}
            {activeNav === "admin-settings" && <AdminSettings onNavigate={setActiveNav} />}
            {activeNav === "hr-notifications" && <NotificationsPage onNavigate={setActiveNav} />}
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
          <ToastContainer />
        </IntelligenceProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}