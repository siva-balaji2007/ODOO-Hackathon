# DAYFLOW Frontend to Backend API Contract Matrix

This matrix defines every frontend route, UI feature, client API invocation, HTTP method, Gateway endpoint, destination microservice, backend controller, authorization role, and database entity.

| Feature / UI Action | Frontend Route | HTTP Method | Gateway Endpoint | Destination Microservice | Backend Controller | Auth & Role | Database Entity |
|---|---|---|---|---|---|---|---|
| **Public Registration** | `/signup` | `POST` | `/api/auth/register` | `auth-service` | `authController.js` | Public (Forces `EMPLOYEE`) | MongoDB `User` |
| **Authentication** | `/login` | `POST` | `/api/auth/login` | `auth-service` | `authController.js` | Public | MongoDB `User` |
| **Get Self User Context** | Global Auth | `GET` | `/api/auth/me` | `auth-service` | `authController.js` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB `User` |
| **Admin HR Provisioning** | `/admin/hr-users` | `POST` | `/api/auth/provision-hr` | `auth-service` | `authController.js` | JWT (`ADMIN`) | MongoDB `User` (`role: HR`) |
| **Fetch HR Users Roster** | `/admin/hr-users` | `GET` | `/api/auth/users/hr` | `auth-service` | `authController.js` | JWT (`ADMIN`) | MongoDB `User` (`role: HR`) |
| **Self Employee Profile** | `/employee/profile` | `GET` | `/api/employees/{id}` | `employee-service` | `EmployeeController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB/H2 `Employee` |
| **Workforce Directory** | `/hr/employees` | `GET` | `/api/employees` | `employee-service` | `EmployeeController.java` | JWT (`HR`, `ADMIN`) | MongoDB/H2 `Employee` |
| **Roster Summary KPIs** | `/hr/dashboard` | `GET` | `/api/employees/summary` | `employee-service` | `EmployeeController.java` | JWT (`HR`, `ADMIN`) | MongoDB/H2 `Employee` |
| **Employee Check-In** | `/employee/attendance` | `POST` | `/api/attendance/check-in` | `attendance-service` | `AttendanceController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB `AttendanceRecord` |
| **Employee Check-Out** | `/employee/attendance` | `POST` | `/api/attendance/check-out` | `attendance-service` | `AttendanceController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB `AttendanceRecord` |
| **Get Today Attendance** | `/employee/dashboard` | `GET` | `/api/attendance/today` | `attendance-service` | `AttendanceController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB `AttendanceRecord` |
| **Attendance Anomalies** | `/hr/attendance` | `GET` | `/api/attendance/anomalies` | `attendance-service` | `AttendanceController.java` | JWT (`HR`, `ADMIN`) | MongoDB `AttendanceAnomaly` |
| **Request Paid Leave** | `/employee/leave` | `POST` | `/api/leaves` | `leave-service` | `LeaveController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB `LeaveRequest` |
| **Get Own Leave Balance** | `/employee/leave` | `GET` | `/api/leaves/balance` | `leave-service` | `LeaveController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB `LeaveBalance` |
| **Get Own Leave History** | `/employee/leave` | `GET` | `/api/leaves/me` | `leave-service` | `LeaveController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | MongoDB `LeaveRequest` |
| **HR View All Leaves** | `/hr/leave` | `GET` | `/api/leaves` | `leave-service` | `LeaveController.java` | JWT (`HR`, `ADMIN`) | MongoDB `LeaveRequest` |
| **Approve Leave Request** | `/hr/leave` | `PUT` | `/api/leaves/{id}/approve` | `leave-service` | `LeaveController.java` | JWT (`HR`, `ADMIN`) | MongoDB `LeaveRequest` |
| **Reject Leave Request** | `/hr/leave` | `PUT` | `/api/leaves/{id}/reject` | `leave-service` | `LeaveController.java` | JWT (`HR`, `ADMIN`) | MongoDB `LeaveRequest` |
| **Department Availability** | `/hr/leave` | `GET` | `/api/leaves/availability-impact` | `leave-service` | `LeaveController.java` | JWT (`HR`, `ADMIN`) | MongoDB `LeaveRequest` |
| **Get Self Net Salary** | `/employee/salary` | `GET` | `/api/payroll/me` | `payroll-service` | `PayrollController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | H2 `Payroll` |
| **HR Salary Update (>15%)**| `/hr/payroll` | `PUT` | `/api/payroll/employee/{empId}` | `payroll-service` | `PayrollController.java` | JWT (`HR`, `ADMIN`) | H2 `Payroll` (`status: PENDING_REVIEW`) |
| **Payroll Variance Queue** | `/hr/payroll` | `GET` | `/api/payroll/flags` | `payroll-service` | `PayrollController.java` | JWT (`HR`, `ADMIN`) | H2 `PayrollVarianceFlag` |
| **Approve Payroll Change** | `/hr/payroll` | `PUT` | `/api/payroll/{id}/approve` | `payroll-service` | `PayrollController.java` | JWT (`HR`, `ADMIN`) | H2 `Payroll` |
| **Reject Payroll Change** | `/hr/payroll` | `PUT` | `/api/payroll/{id}/reject` | `payroll-service` | `PayrollController.java` | JWT (`HR`, `ADMIN`) | H2 `Payroll` |
| **Get User Notifications**| `/employee/notifications`| `GET` | `/api/notifications` | `notification-service` | `NotificationController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | H2 `Notification` |
| **Mark Notification Read** | `/employee/notifications`| `PUT` | `/api/notifications/{id}/read` | `notification-service` | `NotificationController.java` | JWT (`EMPLOYEE`, `HR`, `ADMIN`) | H2 `Notification` |
| **Fetch Prioritized Insights**| `/hr/intelligence` | `GET` | `/api/intelligence/insights` | `intelligence-service` | `IntelligenceController.java` | JWT (`HR`, `ADMIN`) | Operational Engine Interservice |
| **Fetch Risk Metrics** | `/hr/intelligence` | `GET` | `/api/intelligence/metrics` | `intelligence-service` | `IntelligenceController.java` | JWT (`HR`, `ADMIN`) | Operational Engine Interservice |
