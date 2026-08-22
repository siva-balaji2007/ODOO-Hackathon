# DAYFLOW Service Inventory & Health Status

| Service | Port | Eureka Name | Gateway Route | Database | Health Status | Latency |
|---|---|---|---|---|---|---|
| auth-service | 6666 | auth-service | /api/auth/** | MongoDB (auth) | **UP** | 42.46ms |
| employee-service | 1111 | EMPLOYEE-SERVICE | /api/employees/** | MongoDB / H2 | **UP** | 20.98ms |
| attendance-service | 7777 | ATTENDANCE-SERVICE | /api/attendance/** | MongoDB (attendance) | **UP** | 21.99ms |
| leave-service | 8888 | LEAVE-SERVICE | /api/leaves/** | MongoDB (leaves) | **UP** | 26.21ms |
| payroll-service | 8084 | PAYROLL-SERVICE | /api/payroll/** | H2 / In-Memory | **UP** | 38.97ms |
| notification-service | 8085 | NOTIFICATION-SERVICE | /api/notifications/** | H2 / In-Memory | **UP** | 24.83ms |
| intelligence-service | 8086 | INTELLIGENCE-SERVICE | /api/intelligence/** | Engine Intersect | **UP** | 8.04ms |
| gateway-service | 8765 | GATEWAY-SERVICE | Central Edge (/api/*) | None (Zuul Proxy) | **UP** | 64.65ms |
| discovery-service | 8761 | DISCOVERY-SERVICE | Service Registry | None (Eureka) | **UP** | 45.54ms |
| zipkin-service | 9411 | ZIPKIN-SERVICE | Distributed Tracing | In-Memory Tracing | **UP** | 17.77ms |
| frontend | 5174 | N/A | UI Client | LocalStorage / React State | **UP** | 7.96ms |
