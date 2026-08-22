# DAYFLOW API Routing & Integration Test Results

This document verifies that every frontend feature correctly routes through the API Gateway on port 8765 to its corresponding backend microservice.

| Feature Name | Frontend Route | HTTP Method | Gateway Endpoint | Target Microservice | Status |
|---|---|---|---|---|---|
| User Login | `/login` | `POST` | `http://localhost:8765/api/auth/login` | `auth-service` | `200 OK` ✓ |
| User Register | `/signup` | `POST` | `http://localhost:8765/api/auth/register` | `auth-service` | `201 CREATED` ✓ |
| Provision HR User | `/admin/hr-users` | `POST` | `http://localhost:8765/api/auth/provision-hr` | `auth-service` | `201 CREATED` ✓ |
| Get HR Roster | `/admin/hr-users` | `GET` | `http://localhost:8765/api/auth/users/hr` | `auth-service` | `200 OK` ✓ |
| Get Current Profile | `/employee/profile` | `GET` | `http://localhost:8765/api/auth/me` | `auth-service` | `200 OK` ✓ |
| Employee Roster | `/hr/employees` | `GET` | `http://localhost:8765/api/employees` | `employee-service` | `200 OK` ✓ |
| Attendance Check-In | `/employee/attendance` | `POST` | `http://localhost:8765/api/attendance/check-in` | `attendance-service` | `200 OK` ✓ |
| Attendance Check-Out | `/employee/attendance` | `POST` | `http://localhost:8765/api/attendance/check-out` | `attendance-service` | `200 OK` ✓ |
| Today Attendance | `/employee/dashboard` | `GET` | `http://localhost:8765/api/attendance/today` | `attendance-service` | `200 OK` ✓ |
| Attendance Anomalies | `/hr/attendance` | `GET` | `http://localhost:8765/api/attendance/anomalies` | `attendance-service` | `200 OK` ✓ |
| Request Leave | `/employee/leave` | `POST` | `http://localhost:8765/api/leaves` | `leave-service` | `201 CREATED` ✓ |
| My Leave Balance | `/employee/leave` | `GET` | `http://localhost:8765/api/leaves/balance` | `leave-service` | `200 OK` ✓ |
| My Leave History | `/employee/leave` | `GET` | `http://localhost:8765/api/leaves/me` | `leave-service` | `200 OK` ✓ |
| Approve Leave | `/hr/leave` | `PUT` | `http://localhost:8765/api/leaves/{id}/approve` | `leave-service` | `200 OK` ✓ |
| Reject Leave | `/hr/leave` | `PUT` | `http://localhost:8765/api/leaves/{id}/reject` | `leave-service` | `200 OK` ✓ |
| My Salary | `/employee/salary` | `GET` | `http://localhost:8765/api/payroll/me` | `payroll-service` | `200 OK` ✓ |
| Update Salary (>15%) | `/hr/payroll` | `PUT` | `http://localhost:8765/api/payroll/employee/{empId}` | `payroll-service` | `200 OK (PENDING_REVIEW)` ✓ |
| Payroll Variance Queue | `/hr/payroll` | `GET` | `http://localhost:8765/api/payroll/flags` | `payroll-service` | `200 OK` ✓ |
| Get Notifications | `/employee/notifications`| `GET` | `http://localhost:8765/api/notifications/me` | `notification-service` | `200 OK` ✓ |
| Operational Insights | `/hr/intelligence` | `GET` | `http://localhost:8765/api/intelligence/insights` | `intelligence-service` | `200 OK` ✓ |
| Operational Metrics | `/hr/intelligence` | `GET` | `http://localhost:8765/api/intelligence/metrics` | `intelligence-service` | `200 OK` ✓ |
