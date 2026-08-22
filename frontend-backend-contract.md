# DAYFLOW Frontend to Backend Integration Contract

This document specifies the exact mapping between frontend routes, user actions, HTTP methods, API Gateway endpoints, backend microservices, and backend controllers.

| Frontend Feature | Frontend Route | HTTP Method | Gateway Endpoint | Backend Microservice | Controller / Handler | Required Role |
|---|---|---|---|---|---|---|
| **Public Registration** | `/signup` | `POST` | `/api/auth/register` | `auth-service` | `authController.js` | Public |
| **Authentication** | `/login` | `POST` | `/api/auth/login` | `auth-service` | `authController.js` | Public |
| **User Identity Context** | Any Protected Route | `GET` | `/api/auth/me` | `auth-service` | `authController.js` | Authenticated |
| **Admin Provision HR** | `/admin/hr-users` | `POST` | `/api/auth/provision-hr` | `auth-service` | `authController.js` | `ADMIN` |
| **Fetch HR Roster** | `/admin/hr-users` | `GET` | `/api/auth/users/hr` | `auth-service` | `authController.js` | `ADMIN` |
| **Self Employee Profile** | `/employee/profile` | `GET` | `/api/employees/{id}` | `employee-service` | `EmployeeController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **Workforce Directory** | `/hr/employees` | `GET` | `/api/employees` | `employee-service` | `EmployeeController.java` | `HR`, `ADMIN` |
| **Roster Metrics Summary** | `/hr/dashboard` | `GET` | `/api/employees/summary` | `employee-service` | `EmployeeController.java` | `HR`, `ADMIN` |
| **Employee Check-In** | `/employee/attendance` | `POST` | `/api/attendance/check-in` | `attendance-service` | `AttendanceController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **Employee Check-Out** | `/employee/attendance` | `POST` | `/api/attendance/check-out` | `attendance-service` | `AttendanceController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **Today's Attendance** | `/employee/dashboard` | `GET` | `/api/attendance/today` | `attendance-service` | `AttendanceController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **Attendance Anomalies** | `/hr/attendance` | `GET` | `/api/attendance/anomalies` | `attendance-service` | `AttendanceController.java` | `HR`, `ADMIN` |
| **Request Paid Leave** | `/employee/leave` | `POST` | `/api/leaves` | `leave-service` | `LeaveController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **My Leave Balance** | `/employee/leave` | `GET` | `/api/leaves/balance` | `leave-service` | `LeaveController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **My Leave Requests** | `/employee/leave` | `GET` | `/api/leaves/me` | `leave-service` | `LeaveController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **HR All Leaves** | `/hr/leave` | `GET` | `/api/leaves` | `leave-service` | `LeaveController.java` | `HR`, `ADMIN` |
| **Approve Leave** | `/hr/leave` | `PUT` | `/api/leaves/{id}/approve` | `leave-service` | `LeaveController.java` | `HR`, `ADMIN` |
| **Reject Leave** | `/hr/leave` | `PUT` | `/api/leaves/{id}/reject` | `leave-service` | `LeaveController.java` | `HR`, `ADMIN` |
| **Availability Impact** | `/hr/leave` | `GET` | `/api/leaves/availability-impact` | `leave-service` | `LeaveController.java` | `HR`, `ADMIN` |
| **My Monthly Salary** | `/employee/salary` | `GET` | `/api/payroll/me` | `payroll-service` | `PayrollController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **Update Employee Salary**| `/hr/payroll` | `PUT` | `/api/payroll/employee/{empId}` | `payroll-service` | `PayrollController.java` | `HR`, `ADMIN` |
| **Payroll Variance Queue** | `/hr/payroll` | `GET` | `/api/payroll/flags` | `payroll-service` | `PayrollController.java` | `HR`, `ADMIN` |
| **Approve Payroll Change** | `/hr/payroll` | `PUT` | `/api/payroll/{id}/approve` | `payroll-service` | `PayrollController.java` | `HR`, `ADMIN` |
| **Reject Payroll Change** | `/hr/payroll` | `PUT` | `/api/payroll/{id}/reject` | `payroll-service` | `PayrollController.java` | `HR`, `ADMIN` |
| **Get Notifications** | `/employee/notifications`| `GET` | `/api/notifications` | `notification-service` | `NotificationController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **Mark Notification Read** | `/employee/notifications`| `PUT` | `/api/notifications/{id}/read` | `notification-service` | `NotificationController.java` | `EMPLOYEE`, `HR`, `ADMIN` |
| **Prioritized Insights** | `/hr/intelligence` | `GET` | `/api/intelligence/insights` | `intelligence-service` | `IntelligenceController.java` | `HR`, `ADMIN` |
| **Operational Metrics** | `/hr/intelligence` | `GET` | `/api/intelligence/metrics` | `intelligence-service` | `IntelligenceController.java` | `HR`, `ADMIN` |
