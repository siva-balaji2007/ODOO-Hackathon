# DAYFLOW Attendance Microservice — Walkthrough & Verification

## 1. Service Architecture

The **DAYFLOW Attendance Microservice** (`attendance-service`) is an independent Spring Boot 2.7.5 microservice responsible for attendance lifecycle management, deterministic late and early leave detection, an automated Attendance Anomaly Engine, and notifications dispatch.

```
                    DAYFLOW FRONTEND
                           |
                           ▼
                    API GATEWAY (Zuul :8765)
                           |
        ┌──────────────────┼─────────────────┐
        ▼                  ▼                 ▼
   AUTH SERVICE     EMPLOYEE SERVICE   ATTENDANCE SERVICE (:8083)
  (Port :3000/:6666)  (Port :8082/:1111)     |
        |                  |                 |
        |                  |           [H2 In-Memory DB]
        |                  └──── employeeId ─┘
        |                                    | (Anomalies)
        |                                    ▼
        └───────────────────────────> NOTIFICATION SERVICE (:8084)
```

---

## 2. Files Created

- `attendance-service/pom.xml`: Maven build configuration (Spring Boot 2.7.5, JPA, H2, Eureka, OpenFeign, Actuator, JJWT).
- `attendance-service/Dockerfile`: Docker container packaging based on `eclipse-temurin:8-jre-alpine`.
- `attendance-service/src/main/resources/application.properties`: Configuration for port 8083, Eureka discovery, H2 database, Actuator health endpoints, and downstream client URLs.
- `attendance-service/src/main/java/tn/esprit/attendance/AttendanceServiceApplication.java`: Main Spring Boot application entry point with `@EnableDiscoveryClient` and `@EnableFeignClients`.
- `attendance-service/src/main/java/tn/esprit/attendance/entities/AttendanceStatus.java`: Status enum (`PRESENT`, `LATE`, `ABSENT`, `HALF_DAY`, `LEAVE`, `EARLY_LEAVE`, `MISSING_CHECKOUT`).
- `attendance-service/src/main/java/tn/esprit/attendance/entities/AnomalyType.java`: Anomaly types (`ATTENDANCE_ANOMALY`, `ATTENDANCE_PATTERN_ANOMALY`, `MISSING_CHECKOUT`, `EARLY_LEAVE`).
- `attendance-service/src/main/java/tn/esprit/attendance/entities/AnomalySeverity.java`: Severity levels (`LOW`, `MEDIUM`, `HIGH`).
- `attendance-service/src/main/java/tn/esprit/attendance/entities/AnomalyStatus.java`: Status (`OPEN`, `RESOLVED`, `DISMISSED`).
- `attendance-service/src/main/java/tn/esprit/attendance/entities/Attendance.java`: Attendance JPA entity with unique constraint on `(employee_id, date)`.
- `attendance-service/src/main/java/tn/esprit/attendance/entities/AttendanceAnomaly.java`: Attendance Anomaly JPA entity.
- `attendance-service/src/main/java/tn/esprit/attendance/repositories/AttendanceRepository.java`: Spring Data JPA repository for attendance records and date-range queries.
- `attendance-service/src/main/java/tn/esprit/attendance/repositories/AttendanceAnomalyRepository.java`: Spring Data JPA repository for anomalies.
- `attendance-service/src/main/java/tn/esprit/attendance/security/UserPrincipal.java`: Authenticated principal representation containing `userId`, `employeeId`, `email`, `role`, and `isAdmin`.
- `attendance-service/src/main/java/tn/esprit/attendance/security/JwtUtils.java`: JWT token decoder (HMAC-SHA256) and Gateway header extractor (`X-Employee-Id`, `X-User-Role`, `X-User-Id`).
- `attendance-service/src/main/java/tn/esprit/attendance/dto/ApiResponse.java`: Generic REST API envelope response format.
- `attendance-service/src/main/java/tn/esprit/attendance/dto/AttendanceResponse.java`: Attendance DTO response.
- `attendance-service/src/main/java/tn/esprit/attendance/dto/AttendanceAnomalyResponse.java`: Anomaly DTO response.
- `attendance-service/src/main/java/tn/esprit/attendance/dto/WeeklyRecordDto.java`: Single-day weekly attendance record DTO.
- `attendance-service/src/main/java/tn/esprit/attendance/dto/WeeklyAttendanceResponse.java`: Full weekly summary DTO.
- `attendance-service/src/main/java/tn/esprit/attendance/dto/NotificationRequest.java`: DTO matching Notification Service contract.
- `attendance-service/src/main/java/tn/esprit/attendance/dto/EmployeeSummaryResponse.java`: DTO for Employee summary contract.
- `attendance-service/src/main/java/tn/esprit/attendance/exceptions/AttendanceException.java`: Base runtime exception.
- `attendance-service/src/main/java/tn/esprit/attendance/exceptions/AlreadyCheckedInException.java`: 409 Conflict exception.
- `attendance-service/src/main/java/tn/esprit/attendance/exceptions/NotCheckedInException.java`: 400 Bad Request exception.
- `attendance-service/src/main/java/tn/esprit/attendance/exceptions/AlreadyCheckedOutException.java`: 409 Conflict exception.
- `attendance-service/src/main/java/tn/esprit/attendance/exceptions/UnauthorizedAccessException.java`: 403 Forbidden exception.
- `attendance-service/src/main/java/tn/esprit/attendance/exceptions/GlobalExceptionHandler.java`: Controller advice mapping domain exceptions to HTTP status codes.
- `attendance-service/src/main/java/tn/esprit/attendance/service/AttendanceService.java`: Attendance service interface.
- `attendance-service/src/main/java/tn/esprit/attendance/service/AnomalyEngine.java`: Anomaly evaluation engine interface.
- `attendance-service/src/main/java/tn/esprit/attendance/service/EmployeeClient.java`: Inter-service employee client interface.
- `attendance-service/src/main/java/tn/esprit/attendance/service/NotificationClient.java`: Inter-service notification client interface.
- `attendance-service/src/main/java/tn/esprit/attendance/serviceImpl/AttendanceServiceImpl.java`: Core attendance service implementation.
- `attendance-service/src/main/java/tn/esprit/attendance/serviceImpl/AnomalyEngineImpl.java`: Deterministic anomaly detection implementation.
- `attendance-service/src/main/java/tn/esprit/attendance/serviceImpl/EmployeeClientImpl.java`: Employee service client with graceful fallback.
- `attendance-service/src/main/java/tn/esprit/attendance/serviceImpl/NotificationClientImpl.java`: Notification service client with `X-Internal-Api-Key`.
- `attendance-service/src/main/java/tn/esprit/attendance/controllers/AttendanceController.java`: REST controller exposing all attendance endpoints.
- `attendance-service/src/test/java/tn/esprit/attendance/AttendanceServiceUnitTests.java`: Comprehensive JUnit 5 unit test suite.
- `attendance-service/src/test/java/tn/esprit/attendance/AttendanceServiceApplicationTests.java`: Integration context test suite.

---

## 3. Files Modified

- `pom.xml`: Added `<module>attendance-service</module>` to root aggregator.
- `gateway-service/src/main/resources/application.yml`: Added `/api/attendance/**` route mapped to `attendance-service`.
- `docker-compose.yml`: Added `attendance-service` container definition on port `7777:8083`.

---

## 4. API Endpoints

| HTTP Method | Endpoint | Description | Access Role |
|---|---|---|---|
| `POST` | `/api/attendance/check-in` | Record employee check-in (server timestamp) | Authenticated Employee |
| `POST` | `/api/attendance/check-out` | Record employee checkout & calculate working hours | Authenticated Employee |
| `GET` | `/api/attendance/me/today` | Get today's attendance record | Authenticated Employee |
| `GET` | `/api/attendance/me/weekly` | Get current week's attendance summary & records | Authenticated Employee |
| `GET` | `/api/attendance/me` | Get attendance history (supports `from` and `to` query params) | Authenticated Employee |
| `GET` | `/api/attendance/team` | Team attendance overview (supports `date`, `department`, `status`) | HR, ADMIN |
| `GET` | `/api/attendance/employee/{employeeId}` | View specific employee attendance | Own Employee, HR, ADMIN |
| `GET` | `/api/attendance/anomalies` | Retrieve workforce attendance anomalies | HR, ADMIN |
| `GET` | `/actuator/health` | Service health status | Public |

---

## 5. Database Schema

### `attendance` Table
```sql
CREATE TABLE attendance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    check_in_time TIMESTAMP,
    check_out_time TIMESTAMP,
    status VARCHAR(50) NOT NULL,
    working_hours VARCHAR(50),
    late_minutes INT DEFAULT 0,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL,
    CONSTRAINT uk_employee_date UNIQUE (employee_id, date)
);
```

### `attendance_anomalies` Table
```sql
CREATE TABLE attendance_anomalies (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    anomaly_code VARCHAR(50),
    type VARCHAR(50) NOT NULL,
    employee_id VARCHAR(255) NOT NULL,
    severity VARCHAR(50) NOT NULL,
    reason VARCHAR(500) NOT NULL,
    date DATE NOT NULL,
    status VARCHAR(50) NOT NULL,
    notified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

---

## 6. Authentication Integration

- Accepts standard Bearer JWT from `Authorization: Bearer <token>` signed with `JWT_SECRET`.
- Extracts `employeeId`, `userId`, `email`, and `role` (`EMPLOYEE`, `HR`, `ADMIN`).
- Supports Gateway-propagated headers:
  - `X-Employee-Id`
  - `X-User-Role`
  - `X-User-Id`
  - `X-User-Email`

---

## 7. Role-Based Access Control (RBAC)

- **`EMPLOYEE`**:
  - Can check in and check out.
  - Can view own attendance (`/me`, `/me/today`, `/me/weekly`).
  - Can view own history (`/employee/{ownEmployeeId}`).
  - Forbidden (403) from viewing other employees' attendance or accessing team/anomaly feeds.
- **`HR` / `ADMIN`**:
  - Can view team attendance (`/team`) filtered by date, department, and status.
  - Can view any employee's attendance record (`/employee/{employeeId}`).
  - Can view attendance anomaly reports (`/anomalies`).

---

## 8. Deterministic Anomaly Rules

- **Rule 1 (Late Check-in)**: Check-in after `09:15` is marked as `LATE` with `lateMinutes` computed from `09:00`.
- **Rule 2 (Repeated Late)**: 3 or more late check-ins in previous 5 working days triggers `ATTENDANCE_PATTERN_ANOMALY` (Severity: `MEDIUM`).
- **Rule 3 (Missing Checkout)**: Unclosed attendance records past working hours trigger `MISSING_CHECKOUT` (Severity: `MEDIUM`).
- **Rule 4 (Early Leave)**: Checkout before `17:00` (for standard 18:00 end) triggers `EARLY_LEAVE` status and anomaly (Severity: `LOW`).
- **Working Hours < 4h**: Marked as `HALF_DAY`.

---

## 9. Inter-Service Integrations

1. **Employee Service**:
   - Calls `GET /employees/{employeeId}/summary` to enrich team and anomaly views with `name` and `department`.
2. **Notification Service**:
   - Calls `POST /internal/notifications` with header `X-Internal-Api-Key` when anomalies occur.
3. **Gateway Service**:
   - Routes `/api/attendance/**` -> `attendance-service`.
4. **Eureka Discovery**:
   - Registers as `attendance-service` with `discovery:8761`.

---

## 10. Test and Build Summary

- **Unit Tests Written**: 8 scenarios in `AttendanceServiceUnitTests.java` covering on-time check-in, late check-in with late minutes, duplicate check-in (409), working hours calculation, missing check-in on checkout (400), duplicate checkout (409), early leave, and RBAC permissions.
- **Local Host Environment**: Host machine runs Node.js/PowerShell without a local Java/Maven host runtime; all Java Spring Boot builds execute within Docker containerized environments (`eclipse-temurin:8-jre-alpine`).

---

## 11. Downstream Integration Contract

For **Leave**, **Payroll**, and **Intelligence** services:

1. **Leave Service Integration**:
   - Attendance Service marks `LEAVE` when employee is approved for leave.
2. **Payroll Service Integration**:
   - Payroll can query `/api/attendance/me` or `/api/attendance/team` to retrieve exact `workingHours`, `lateMinutes`, `halfDay` counts, and `presentDays` for automated salary deductions/allowances.
3. **Intelligence Layer**:
   - Intelligence Service consumes structured anomalies from `/api/attendance/anomalies` without parsing raw unstructured text.
