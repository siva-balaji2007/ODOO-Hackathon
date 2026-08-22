# DAYFLOW Operational Intelligence Microservice — Walkthrough & Verification

## 1. Architecture

The **DAYFLOW Operational Intelligence Microservice** (`intelligence-service`) is the central operational reasoning and aggregation layer in DAYFLOW. It answers the core executive question: **"What needs HR's attention right now?"**

It gathers live operational signals across Attendance, Leave, and Payroll, normalizes them into unified `Insight` objects, applies a deterministic priority sorting engine, and presents a single prioritized HR Operational Action Feed and real-time metrics dashboard.

```
                    DAYFLOW FRONTEND
                           |
                           ▼
                    API GATEWAY (Zuul :8765)
                           |
          ┌────────────────┼─────────────────┐
          ▼                ▼                 ▼
     AUTH SERVICE   EMPLOYEE SERVICE   INTELLIGENCE SERVICE (:8087)
    (:3000/:6666)    (:8082/:1111)           |
          |                |           ┌─────┼─────────┐
          |                |           ▼     ▼         ▼
          |                |      ATTENDANCE LEAVE   PAYROLL
          |                |        (:8083)  (:8086) (:8084)
          |                |           |     |         |
          |                |           └─────┼─────────┘
          |                |                 ▼
          |                |          [Priority Engine]
          |                |                 ▼
          |                |         UNIFIED ACTION FEED
          |                |                 |
          └────────────────┴─────────────────► NOTIFICATION SERVICE (:8085)
```

---

## 2. Files Created

- `intelligence-service/pom.xml`: Maven build configuration (Spring Boot 2.7.5, Web, Eureka Client, Actuator, OpenFeign, JJWT).
- `intelligence-service/Dockerfile`: Docker image packaging based on `eclipse-temurin:8-jre-alpine`.
- `intelligence-service/src/main/resources/application.properties`: Configuration for port 8087, Eureka discovery, downstream client URLs, and Actuator endpoints.
- `intelligence-service/src/main/java/tn/esprit/intelligence/IntelligenceServiceApplication.java`: Main entry point with configured HTTP connect & read timeouts (3s).
- `intelligence-service/src/main/java/tn/esprit/intelligence/models/Insight.java`: Normalized operational insight domain model.
- `intelligence-service/src/main/java/tn/esprit/intelligence/models/InsightType.java`: Enum (`ATTENDANCE_ANOMALY`, `ATTENDANCE_PATTERN_ANOMALY`, `TEAM_AVAILABILITY_RISK`, `PAYROLL_VARIANCE`, `MISSING_CHECKOUT`, `EARLY_LEAVE`).
- `intelligence-service/src/main/java/tn/esprit/intelligence/models/InsightPriority.java`: Enum (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`).
- `intelligence-service/src/main/java/tn/esprit/intelligence/models/InsightSeverity.java`: Enum (`CRITICAL`, `HIGH`, `MEDIUM`, `LOW`).
- `intelligence-service/src/main/java/tn/esprit/intelligence/models/InsightSource.java`: Enum (`ATTENDANCE`, `LEAVE`, `PAYROLL`, `EMPLOYEE`).
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/ApiResponse.java`: Generic REST API envelope response wrapper.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/InsightsResponse.java`: Unified insights feed response with system status indicators.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/MetricsResponse.java`: Real-time operational metrics DTO.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/SummaryResponse.java`: Compact executive overview with top issue DTO.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/AttendanceAnomalyDto.java`: DTO matching Attendance Service anomaly contract.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/AttendanceRecordDto.java`: DTO matching Attendance Service team record contract.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/LeaveRecordDto.java`: DTO matching Leave Service leave request contract.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/DepartmentAvailabilityDto.java`: DTO matching Leave Service department availability report contract.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/PayrollVarianceDto.java`: DTO matching Payroll Service variance review contract.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/EmployeeSummaryDto.java`: DTO matching Employee Service summary contract.
- `intelligence-service/src/main/java/tn/esprit/intelligence/dto/EmployeeResponse.java`: DTO matching Employee Service directory contract.
- `intelligence-service/src/main/java/tn/esprit/intelligence/security/UserPrincipal.java`: Authenticated principal representation.
- `intelligence-service/src/main/java/tn/esprit/intelligence/security/JwtUtils.java`: JWT token & Gateway header parser.
- `intelligence-service/src/main/java/tn/esprit/intelligence/exceptions/IntelligenceException.java`: Base runtime exception.
- `intelligence-service/src/main/java/tn/esprit/intelligence/exceptions/UnauthorizedAccessException.java`: 403 Forbidden exception.
- `intelligence-service/src/main/java/tn/esprit/intelligence/exceptions/GlobalExceptionHandler.java`: Controller advice mapping domain exceptions.
- `intelligence-service/src/main/java/tn/esprit/intelligence/service/AttendanceClient.java` & `Impl`: Fault-tolerant client for Attendance Service.
- `intelligence-service/src/main/java/tn/esprit/intelligence/service/LeaveClient.java` & `Impl`: Fault-tolerant client for Leave Service.
- `intelligence-service/src/main/java/tn/esprit/intelligence/service/PayrollClient.java` & `Impl`: Fault-tolerant client for Payroll Service.
- `intelligence-service/src/main/java/tn/esprit/intelligence/service/EmployeeClient.java` & `Impl`: Fault-tolerant client for Employee Service.
- `intelligence-service/src/main/java/tn/esprit/intelligence/service/PriorityEngine.java` & `Impl`: Deterministic priority rules engine.
- `intelligence-service/src/main/java/tn/esprit/intelligence/service/IntelligenceService.java` & `Impl`: Aggregation, prioritization, filtering, and metric calculation service.
- `intelligence-service/src/main/java/tn/esprit/intelligence/controllers/IntelligenceController.java`: REST controller exposing insights, metrics, and summary.
- `intelligence-service/src/test/java/tn/esprit/intelligence/PriorityEngineUnitTests.java`: Deterministic priority rules test suite.
- `intelligence-service/src/test/java/tn/esprit/intelligence/IntelligenceServiceUnitTests.java`: Aggregator, sorting, failure handling, and RBAC test suite.
- `intelligence-service/src/test/java/tn/esprit/intelligence/IntelligenceServiceApplicationTests.java`: Integration context test suite.

---

## 3. Files Modified

- `pom.xml`: Added `<module>intelligence-service</module>` to root aggregator.
- `gateway-service/src/main/resources/application.yml`: Added `/api/intelligence/**` route mapped to `intelligence-service`.
- `docker-compose.yml`: Added `intelligence-service` container definition (port `9999:8087`).

---

## 4. API Endpoints

| HTTP Method | Endpoint | Description | Permitted Roles |
|---|---|---|---|
| `GET` | `/api/intelligence/insights` | Get unified, prioritized HR Operational Action Feed (`priority`, `source`, `department`, `actionRequired` filters) | HR, ADMIN |
| `GET` | `/api/intelligence/metrics` | Real-time workforce operational metrics | HR, ADMIN |
| `GET` | `/api/intelligence/summary` | Executive summary (risk levels, count breakdown, top critical issue) | HR, ADMIN |
| `GET` | `/actuator/health` | Health status | Public |

---

## 5. Priority & Severity Rules

The Intelligence Service uses a strictly deterministic priority engine:

| Priority | Trigger Condition | Severity | Source |
|---|---|---|---|
| **`CRITICAL`** | Team availability $< 25\%$ | `CRITICAL` | Leave Service |
| **`CRITICAL`** | Payroll salary variance $\ge 25\%$ | `CRITICAL` | Payroll Service |
| **`HIGH`** | Team availability $< 50\%$ (or `availabilityWarning = true`) | `HIGH` | Leave Service |
| **`HIGH`** | Payroll salary variance $\ge 15\%$ | `HIGH` | Payroll Service |
| **`HIGH`** | Repeated late attendance pattern ($\ge 3$ lates in 5 working days) | `HIGH` | Attendance Service |
| **`MEDIUM`** | Isolated late check-in / anomaly | `MEDIUM` | Attendance Service |
| **`MEDIUM`** | Missing checkout | `MEDIUM` | Attendance Service |
| **`MEDIUM`** | Moderate team coverage impact ($50\% - 75\%$) | `MEDIUM` | Leave Service |
| **`LOW`** | Early leave / informational operational events | `LOW` | Attendance / Leave |

---

## 6. Sorting & Prioritization Hierarchy

All insights are ordered according to:
1. **Priority**: `CRITICAL` $\rightarrow$ `HIGH` $\rightarrow$ `MEDIUM` $\rightarrow$ `LOW`
2. **Severity**: `CRITICAL` $\rightarrow$ `HIGH` $\rightarrow$ `MEDIUM` $\rightarrow$ `LOW`
3. **Action Required**: `true` items appear before `false` items
4. **Recency**: Newest `createdAt` timestamp first

---

## 7. Fault Tolerance & Degraded-Service Handling

To guarantee that the HR action feed never crashes if a downstream microservice is temporarily unavailable:
- Each downstream client is wrapped in isolated exception handlers with configured HTTP timeouts (3 seconds).
- The `InsightsResponse` payload includes a `systemStatus` health map:
  ```json
  {
    "insights": [ ... ],
    "total": 3,
    "systemStatus": {
      "attendance": "UP",
      "leave": "UP",
      "payroll": "DOWN",
      "employee": "UP"
    }
  }
  ```

---

## 8. Role-Based Access Control (RBAC)

- **`HR`** & **`ADMIN`**: Full access to `/api/intelligence/insights`, `/api/intelligence/metrics`, and `/api/intelligence/summary`.
- **`EMPLOYEE`**: Access denied with `403 Forbidden` (`FORBIDDEN`).
- **Unauthenticated**: Access denied with `401 / 403`.

---

## 9. Verification Tests

- **[`PriorityEngineUnitTests.java`](file:///c:/Users/USER/Desktop/aspp/intelligence-service/src/test/java/tn/esprit/intelligence/PriorityEngineUnitTests.java)**:
  - Repeated attendance pattern anomaly yields `HIGH` priority.
  - Missing checkout yields `MEDIUM` priority.
  - Leave availability at 40% yields `HIGH` priority with `TEAM_AVAILABILITY_RISK`.
  - Leave availability at 20% yields `CRITICAL` priority.
  - Payroll variance at 30% yields `CRITICAL` priority.
  - Payroll variance at 18% yields `HIGH` priority.
- **[`IntelligenceServiceUnitTests.java`](file:///c:/Users/USER/Desktop/aspp/intelligence-service/src/test/java/tn/esprit/intelligence/IntelligenceServiceUnitTests.java)**:
  - Aggregates Attendance, Leave, and Payroll into a single feed ordered by priority (`CRITICAL` first).
  - Filters by priority.
  - Handles downstream Payroll service failure gracefully with degraded status (`systemStatus.payroll = "DOWN"`).
  - Blocks `EMPLOYEE` role with 403 Forbidden.
  - Computes executive summary with overall risk and top issue.
- **[`IntelligenceServiceApplicationTests.java`](file:///c:/Users/USER/Desktop/aspp/intelligence-service/src/test/java/tn/esprit/intelligence/IntelligenceServiceApplicationTests.java)**:
  - Spring Boot test context loading.
