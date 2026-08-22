import React from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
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
import { AdminHrUsers } from "./pages/admin/AdminHrUsers";

// Shared Pages
import { NotificationsPage } from "./pages/shared/NotificationsPage";

/* Global Inter Font & Custom Utility CSS */
function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');

      body {
        font-family: 'Inter', sans-serif;
        background-color: #F8FAFC;
        color: #0F172A;
        margin: 0;
        padding: 0;
        overflow-x: hidden;
      }
      .font-mono {
        font-family: 'IBM Plex Mono', monospace;
      }
      .df-scrollbar::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      .df-scrollbar::-webkit-scrollbar-thumb {
        background: #CBD5E1;
        border-radius: 10px;
      }

      /* Keyframe Animations */
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes floatSlow {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-10px) rotate(1deg); }
      }
      @keyframes pulseGlow {
        0%, 100% { box-shadow: 0 0 15px rgba(79, 70, 229, 0.2); }
        50% { box-shadow: 0 0 30px rgba(99, 102, 241, 0.4); }
      }

      .animate-fade-in {
        animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .animate-float {
        animation: floatSlow 6s ease-in-out infinite;
      }
      .animate-pulse-glow {
        animation: pulseGlow 3s infinite ease-in-out;
      }
    `}</style>
  );
}

// Protected Route Guard with Role Verification
function ProtectedRoute({ allowedRoles, title, children }) {
  const { isAuthenticated, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center text-sm font-bold text-[#64748B]">
        Loading workspace credentials...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/403" replace />;
  }

  return (
    <PageLayout title={title}>
      <div className="animate-fade-in">{children}</div>
    </PageLayout>
  );
}

// Public Route Wrapper (Redirects to Dashboard if authenticated)
function PublicOnlyRoute({ children }) {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) return null;

  if (isAuthenticated) {
    if (role === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
    if (role === "HR") return <Navigate to="/hr/dashboard" replace />;
    return <Navigate to="/employee/dashboard" replace />;
  }

  return children;
}

// Root Route Handler
function RootRoute() {
  const { isAuthenticated, role, loading } = useAuth();

  if (loading) return null;

  if (isAuthenticated) {
    if (role === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
    if (role === "HR") return <Navigate to="/hr/dashboard" replace />;
    return <Navigate to="/employee/dashboard" replace />;
  }

  return <LandingPage />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<RootRoute />} />
      <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
      <Route path="/signup" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />
      <Route path="/403" element={<Unauthorized403 />} />
      <Route path="/404" element={<NotFound404 />} />

      {/* EMPLOYEE ROUTES */}
      <Route
        path="/employee/dashboard"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYEE", "HR", "ADMIN"]} title="Employee Workday Dashboard">
            <EmployeeDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/attendance"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYEE", "HR", "ADMIN"]} title="Attendance & Time Tracking">
            <EmployeeAttendance />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/leave"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYEE", "HR", "ADMIN"]} title="Leave Management & Accruals">
            <EmployeeLeave />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/salary"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYEE", "HR", "ADMIN"]} title="Compensation & Monthly Salary">
            <EmployeeSalary />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/notifications"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYEE", "HR", "ADMIN"]} title="My Notifications">
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/profile"
        element={
          <ProtectedRoute allowedRoles={["EMPLOYEE", "HR", "ADMIN"]} title="Employee Profile & Settings">
            <EmployeeProfile />
          </ProtectedRoute>
        }
      />

      {/* HR ROUTES */}
      <Route
        path="/hr/dashboard"
        element={
          <ProtectedRoute allowedRoles={["HR", "ADMIN"]} title="HR Operational Control Center">
            <HrDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/employees"
        element={
          <ProtectedRoute allowedRoles={["HR", "ADMIN"]} title="Workforce Directory">
            <HrEmployeeDirectory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/attendance"
        element={
          <ProtectedRoute allowedRoles={["HR", "ADMIN"]} title="Workforce Attendance Monitoring">
            <HrAttendance />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/leave"
        element={
          <ProtectedRoute allowedRoles={["HR", "ADMIN"]} title="Leave Management & Capacity">
            <HrLeaveManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/payroll"
        element={
          <ProtectedRoute allowedRoles={["HR", "ADMIN"]} title="Payroll Operations & Variance Queue">
            <HrPayroll />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/intelligence"
        element={
          <ProtectedRoute allowedRoles={["HR", "ADMIN"]} title="Operational Intelligence Feed">
            <HrInsights />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hr/notifications"
        element={
          <ProtectedRoute allowedRoles={["HR", "ADMIN"]} title="HR Operational Alerts">
            <NotificationsPage />
          </ProtectedRoute>
        }
      />

      {/* ADMIN ROUTES */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Enterprise Admin Console">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/employees"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Workforce Directory (Admin)">
            <HrEmployeeDirectory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/attendance"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Workforce Attendance Monitoring">
            <HrAttendance />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/leave"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Leave Management & Capacity">
            <HrLeaveManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payroll"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Payroll Review & Approvals">
            <HrPayroll />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/intelligence"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Operational Intelligence Engine">
            <HrInsights />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/notifications"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Admin Notifications">
            <NotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/hr-users"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="HR Account Provisioning & Users">
            <AdminHrUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={["ADMIN"]} title="Workspace Settings">
            <AdminSettings />
          </ProtectedRoute>
        }
      />

      {/* Catch-all 404 Route */}
      <Route path="*" element={<NotFound404 />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <IntelligenceProvider>
            <GlobalStyle />
            <AppRoutes />
            <ToastContainer />
          </IntelligenceProvider>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}