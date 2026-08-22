# DAYFLOW Leave Microservice — Walkthrough & Verification

## 1. Architecture

The **DAYFLOW Leave Microservice** (`leave-service`) is an independent Spring Boot 2.7.5 microservice that manages leave lifecycle (requests, balances, history, approvals, rejections, cancellations), overlapping leave detection, a deterministic **Team Availability Engine**, and automated high-impact availability risk alerts dispatched to the Notification Service.

```
                    DAYFLOW FRONTEND
                           |
                           ▼
                    API GATEWAY (Zuul :8765)
                           |
        ┌──────────────────┼─────────────────┐
        ▼                  ▼                 ▼
   AUTH SERVICE     EMPLOYEE SERVICE    LEAVE SERVICE (:8086)
  (Port :3000/:6666)  (Port :8082/:1111)     |
        |                  |                 |
        |                  |           [H2 In-Memory DB]
        |                  └──── employeeId ─┘
        |                                    | (Availability Risk & Approvals)
        |                                    ▼
        └───────────────────────────> NOTIFICATION SERVICE (:8085)
```

> **Note**: The legacy `conge-service` remains completely untouched and independent.

---

## 2. Files Created

- `leave-service/pom.xml`: Maven build configuration (Spring Boot 2.7.5, JPA, H2, Eureka, OpenFeign, Actuator, JJWT).
- `leave-service/Dockerfile`: Docker container configuration (`eclipse-temurin:8-jre-alpine`).
- `leave-service/src/main/resources/application.properties`: Configuration for port 8086, Eureka discovery, H2 in-memory DB (`leavedb`), Actuator health, and downstream service URLs.
- `leave-service/src/main/java/tn/esprit/leave/LeaveServiceApplication.java`: Main Spring Boot application entry point.
- `leave-service/src/main/java/tn/esprit/leave/entities/LeaveType.java`: Enum (`PAID`, `SICK`, `UNPAID`).
- `leave-service/src/main/java/tn/esprit/leave/entities/LeaveStatus.java`: Enum (`PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`).
- `leave-service/src/main/java/tn/esprit/leave/entities/LeaveImpactScore.java`: Enum (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).
- `leave-service/src/main/java/tn/esprit/leave/entities/LeaveRequest.java`: JPA entity for leave requests.
- `leave-service/src/main/java/tn/esprit/leave/repositories/LeaveRequestRepository.java`: Spring Data JPA repository for leave records, overlap queries, and department queries.
- `leave-service/src/main/java/tn/esprit/leave/security/UserPrincipal.java`: Authenticated principal representation containing `userId`, `employeeId`, `email`, `role`, and `isAdmin`.
- `leave-service/src/main/java/tn/esprit/leave/security/JwtUtils.java`: JWT token decoder (HMAC-SHA256) and Gateway header extractor (`X-Employee-Id`, `X-User-Role`, `X-User-Id`).
- `leave-service/src/main/java/tn/esprit/leave/dto/ApiResponse.java`: Generic REST API envelope response format.
- `leave-service/src/main/java/tn/esprit/leave/dto/LeaveCreateRequest.java`: Request DTO for creating leave.
- `leave-service/src/main/java/tn/esprit/leave/dto/LeaveRejectRequest.java`: Request DTO for rejecting leave.
- `leave-service/src/main/java/tn/esprit/leave/dto/LeaveResponse.java`: Detailed leave response DTO.
- `leave-service/src/main/java/tn/esprit/leave/dto/BalanceDetailDto.java`: DTO for category balance (`allocated`, `used`, `remaining`).
- `leave-service/src/main/java/tn/esprit/leave/dto/LeaveBalanceResponse.java`: Response DTO for employee leave balance.
- `leave-service/src/main/java/tn/esprit/leave/dto/DepartmentAvailabilityResponse.java`: Response DTO for department impact report.
- `leave-service/src/main/java/tn/esprit/leave/dto/NotificationRequest.java`: DTO matching Notification Service contract.
- `leave-service/src/main/java/tn/esprit/leave/dto/EmployeeSummaryResponse.java`: DTO for Employee summary contract.
- `leave-service/src/main/java/tn/esprit/leave/dto/EmployeeResponse.java`: DTO for Employee directory list contract.
- `leave-service/src/main/java/tn/esprit/leave/exceptions/LeaveException.java`: Base runtime exception.
- `leave-service/src/main/java/tn/esprit/leave/exceptions/LeaveOverlapException.java`: 409 Conflict exception.
- `leave-service/src/main/java/tn/esprit/leave/exceptions/InsufficientLeaveBalanceException.java`: 400 Bad Request exception.
- `leave-service/src/main/java/tn/esprit/leave/exceptions/LeaveNotFoundException.java`: 404 Not Found exception.
- `leave-service/src/main/java/tn/esprit/leave/exceptions/InvalidLeaveStateException.java`: 400 Bad Request exception.
- `leave-service/src/main/java/tn/esprit/leave/exceptions/UnauthorizedAccessException.java`: 403 Forbidden exception.
- `leave-service/src/main/java/tn/esprit/leave/exceptions/GlobalExceptionHandler.java`: Controller advice mapping domain exceptions to HTTP status codes.
- `leave-service/src/main/java/tn/esprit/leave/service/LeaveService.java`: Core leave service interface.
- `leave-service/src/main/java/tn/esprit/leave/service/TeamAvailabilityEngine.java`: Team availability engine interface.
- `leave-service/src/main/java/tn/esprit/leave/service/EmployeeClient.java`: Inter-service employee client interface.
- `leave-service/src/main/java/tn/esprit/leave/service/NotificationClient.java`: Inter-service notification client interface.
- `leave-service/src/main/java/tn/esprit/leave/serviceImpl/LeaveServiceImpl.java`: Leave service business logic implementation.
- `leave-service/src/main/java/tn/esprit/leave/serviceImpl/TeamAvailabilityEngineImpl.java`: Availability calculation and warning engine.
- `leave-service/src/main/java/tn/esprit/leave/serviceImpl/EmployeeClientImpl.java`: Employee service client with graceful fallback.
- `leave-service/src/main/java/tn/esprit/leave/serviceImpl/NotificationClientImpl.java`: Notification service client with `X-Internal-Api-Key`.
- `leave-service/src/main/java/tn/esprit/leave/controllers/LeaveController.java`: REST controller exposing all leave endpoints.
- `leave-service/src/test/java/tn/esprit/leave/LeaveServiceUnitTests.java`: Comprehensive JUnit 5 unit test suite.
- `leave-service/src/test/java/tn/esprit/leave/TeamAvailabilityEngineUnitTests.java`: Availability calculation test suite.
- `leave-service/src/test/java/tn/esprit/leave/LeaveServiceApplicationTests.java`: Integration context test suite.

---

## 3. Files Modified

- `pom.xml`: Added `<module>leave-service</module>` to root aggregator.
- `gateway-service/src/main/resources/application.yml`: Added `/api/leaves/**` route mapped to `leave-service`.
- `docker-compose.yml`: Added `leave-service` container definition (port `8888:8086`).

---

## 4. API Endpoints

| HTTP Method | Endpoint | Description | Access Role |
|---|---|---|---|
| `POST` | `/api/leaves` | Submit new leave request with availability calculation | Authenticated Employee |
| `GET` | `/api/leaves/me/balance` | Get employee's annual leave balance & remaining days | Authenticated Employee |
| `GET` | `/api/leaves/me` | Get authenticated employee's leave requests history | Authenticated Employee |
| `GET` | `/api/leaves/{id}` | Get leave request details by ID or code (e.g. `L1001`) | Own Employee, HR, ADMIN |
| `GET` | `/api/leaves` | List all leave requests with filters (`status`, `department`, `employeeId`, `startDate`, `endDate`) | HR, ADMIN |
| `PUT` | `/api/leaves/{id}/approve` | Approve a pending leave request | HR, ADMIN |
| `PUT` | `/api/leaves/{id}/reject` | Reject a pending leave request with reason | HR, ADMIN |
| `PUT` | `/api/leaves/{id}/cancel` | Cancel a pending or approved leave request | Own Employee, HR, ADMIN |
| `GET` | `/api/leaves/impact/department/{department}` | Get department availability impact report | HR, ADMIN |
| `GET` | `/actuator/health` | Service health check | Public |

---

## 5. Database Schema

### `leave_requests` Table
```sql
CREATE TABLE leave_requests (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    leave_code VARCHAR(50),
    employee_id VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason VARCHAR(1000),
    rejection_reason VARCHAR(1000),
    status VARCHAR(50) NOT NULL,
    leave_impact_score VARCHAR(50),
    availability_ratio DOUBLE,
    availability_warning BOOLEAN DEFAULT FALSE,
    warning_type VARCHAR(100),
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);
```

---

## 6. Leave Balance Rules

- **Annual Allowances**:
  - `PAID`: 20 days / calendar year
  - `SICK`: 10 days / calendar year
  - `UNPAID`: Unlimited (no balance restriction)
- **Usage Calculation**:
  - Only `APPROVED` leave requests in the current calendar year count toward used days.
  - `PENDING`, `REJECTED`, or `CANCELLED` requests do NOT consume balance.
  - `Remaining Days = max(0, Allocated Days - Used Days)`.

---

## 7. Availability Formula & Impact Scoring

### Mathematical Formula
$$\text{Availability Ratio} = \frac{N - (L + 1)}{N} \times 100$$

Where:
- $N$ = Total active employees in the department (retrieved via `employee-service`).
- $L$ = Number of distinct employees in that department with overlapping `APPROVED` or `PENDING` leaves during the requested period $[startDate, endDate]$.
- $+1$ = The current leave request.

### Impact Score & Warning Thresholds
- $\text{Availability Ratio} \ge 75.0\%$: **`LOW`** impact, `availabilityWarning = false`.
- $50.0\% \le \text{Availability Ratio} < 75.0\%$: **`MEDIUM`** impact, `availabilityWarning = false`.
- $25.0\% \le \text{Availability Ratio} < 50.0\%$: **`HIGH`** impact, `availabilityWarning = true`, `warningType = "HIGH_IMPACT_AVAILABILITY_WARNING"`.
- $\text{Availability Ratio} < 25.0\%$: **`CRITICAL`** impact, `availabilityWarning = true`, `warningType = "HIGH_IMPACT_AVAILABILITY_WARNING"`.

---

## 8. Inter-Service Integration Contracts

1. **Employee Service**:
   - `GET /employees/{employeeId}/summary`: Fetches employee `name`, `department`, and `status`.
   - `GET /employees?department={dept}&status=ACTIVE`: Retrieves active department roster for availability calculation.
2. **Notification Service**:
   - `POST /internal/notifications` with `X-Internal-Api-Key: dayflow-internal-notify-key`:
     - Dispatches `LEAVE_APPROVED` when HR approves.
     - Dispatches `LEAVE_REJECTED` when HR rejects.
     - Dispatches `HIGH_IMPACT_LEAVE` to HR when availability drops $<50\%$.
3. **API Gateway**:
   - Routes `/api/leaves/**` -> `leave-service`.
4. **Eureka Discovery**:
   - Registers as `leave-service` with `http://discovery:8761/eureka/`.

---

## 9. Test Verification Summary

- **Unit Tests**:
  - `LeaveServiceUnitTests.java`: 8 scenarios testing leave request submission, overlap detection, insufficient balance prevention, balance calculation, HR approval, HR rejection, cross-employee access blocking (403), and cancellation.
  - `TeamAvailabilityEngineUnitTests.java`: 3 scenarios testing 50% threshold without warning (10 employees, 4 unavailable + 1 new), 40% threshold triggering `HIGH_IMPACT_AVAILABILITY_WARNING` (10 employees, 5 unavailable + 1 new), and department impact reports.
- **Spring Boot Context Test**:
  - `LeaveServiceApplicationTests.java` configured for `@SpringBootTest`.

---

## 10. Integration Contract for Downstream Services

- **Payroll Service**:
  - Queries approved leaves via `GET /api/leaves?employeeId={empId}&status=APPROVED` to compute unpaid leave deductions.
- **Attendance Service**:
  - Marks employee attendance as `LEAVE` when `GET /api/leaves/me` indicates an active approved leave for the date.
- **Intelligence Layer**:
  - Consumes `/api/leaves/impact/department/{department}` and `/api/leaves` to identify department-wide burnout risks and leave coverage bottlenecks.
