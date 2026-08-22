# DAYFLOW HRMS — Enterprise Microservices Platform

[![Architecture](https://img.shields.io/badge/Architecture-Microservices-blue.svg)](https://spring.io/projects/spring-cloud)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-2.7.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Node.js](https://img.shields.io/badge/Node.js-Express%20%7C%20JWT-green.svg)](https://nodejs.org/)
[![React UI](https://img.shields.io/badge/Frontend-React%20%7C%20Vite%20%7C%20Tailwind-blueviolet.svg)](https://vitejs.dev/)
[![Docker](https://img.shields.io/badge/Deployment-Docker%20Compose-2496ED.svg)](https://www.docker.com/)

**DAYFLOW HRMS** is an enterprise-grade, cloud-native Human Resource Management System built with a microservices architecture. It powers complete HR lifecycles including **Employee Records, Attendance & Anomaly Tracking, Leave & Availability Management, Automated Payroll Processing, Recruitment, Operational Intelligence, and Real-Time Notifications**.

---

## 📑 Table of Contents

- [Architecture Overview](#-architecture-overview)
- [Microservices Ecosystem](#-microservices-ecosystem)
- [Key Features](#-key-features)
- [Port Directory & Service Mapping](#-port-directory--service-mapping)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
  - [Option A: Running with Docker Compose (Recommended)](#option-a-running-with-docker-compose-recommended)
  - [Option B: Running Services Locally](#option-b-running-services-locally)
- [Detailed Service Breakdown](#-detailed-service-breakdown)
- [Security & Authentication](#-security--authentication)
- [Directory Structure](#-directory-structure)
- [License & Contributing](#-license--contributing)

---

## 🏗 Architecture Overview

DAYFLOW uses **Spring Cloud Netflix Eureka** for service discovery, **Spring Cloud / Zuul API Gateway** as a single entry point, and an **Express/MongoDB Auth Service** for JWT token issuance and user identity control. Microservices communicate asynchronously and synchronously using **OpenFeign** REST clients and distributed event dispatchers.

```
                                  +-----------------------+
                                  |   DAYFLOW FRONTENDS   |
                                  |  (React/Vite :5173)   |
                                  |  (Angular    :4200)   |
                                  +-----------+-----------+
                                              |
                                              v
                                  +-----------------------+
                                  |      API GATEWAY      |
                                  |     (Port :8765)      |
                                  +-----------+-----------+
                                              |
      +---------------------------------------+---------------------------------------+
      |                                       |                                       |
      v                                       v                                       v
+--------------+                       +--------------+                       +--------------+
| AUTH SERVICE |                       | EUREKA       |                       | ZIPKIN       |
| (Node/Mongo) |                       | DISCOVERY    |                       | TRACING      |
| Port :6666   |                       | Port :8761   |                       | Port :9411   |
+--------------+                       +--------------+                       +--------------+
      |
      +-----------------------------------+-----------------------------------+
      |                                   |                                   |
      v                                   v                                   v
+------------------+             +------------------+             +------------------+
| EMPLOYEE SERVICE |             | ATTENDANCE SERV. |             | LEAVE SERVICE    |
| Port :1111/8082  |             | Port :7777/8083  |             | Port :8888/8086  |
+------------------+             +--------+---------+             +--------+---------+
      |                                   |                                   |
      +-----------------+-----------------+-----------------+-----------------+
                        |                                   |
                        v                                   v
             +--------------------+              +--------------------+
             | PAYROLL SERVICE    |              | INTELLIGENCE SERV. |
             | Port :8084         |              | Port :8086/8087    |
             +---------+----------+              +---------+----------+
                       |                                   |
                       +-----------------+-----------------+
                                         |
                                         v
                              +--------------------+
                              | NOTIFICATION SERV. |
                              | Port :8085         |
                              +--------------------+
```

---

## 🧩 Microservices Ecosystem

| Microservice | Technology | Port (Host / Container) | Primary Responsibilities |
| :--- | :--- | :--- | :--- |
| **`discovery-service`** | Spring Cloud Eureka Server | `8761:8761` | Service Registry & Dynamic Discovery |
| **`gateway-service`** | Spring Cloud / Zuul Gateway | `8765:8765` | Centralized Routing, Rate Limiting, API Entry Point |
| **`zipkin-service`** | Spring Cloud Zipkin | `9411:9411` | Distributed Request Tracing & Latency Diagnostics |
| **`auth-service`** | Node.js + Express + MongoDB | `6666:3000` | User Authentication, JWT Tokens, Role Enforcement |
| **`employee-service`** | Spring Boot 2.7.5 | `1111:8082` | Employee Profiles, Departments, Hierarchy & Management |
| **`attendance-service`**| Spring Boot 2.7.5 + Feign | `7777:8083` | Attendance Check-in/out, Late Detection & Anomaly Engine |
| **`leave-service`** | Spring Boot 2.7.5 + Feign | `8888:8086` | Leave Requests, Balances, Team Availability & Risk Engine |
| **`payroll-service`** | Spring Boot 2.7.5 | `8084:8084` | Automated Salary Computation, Payslips, Allowances/Deductions |
| **`intelligence-service`**| Spring Boot 2.7.5 | `8086:8086` | Executive Operational Action Feed, Aggregated Metrics & Risk Scoring |
| **`notification-service`**| Spring Boot 2.7.5 | `8085:8085` | In-App & Email Alerts Dispatcher |
| **`position-service`** | Spring Boot 2.7.5 | `3333:8080` | Job Roles, Designations & Organization Positions |
| **`recruitement-service`**| Spring Boot 2.7.5 | `4444:8080` | Job Openings, Candidate Tracking & Hiring Pipeline |
| **`account-service`** | Spring Boot | `8541:8541` | HR Financial Accounting & Ledger Integration |
| **`customer-service`** | Spring Boot | `8542:8542` | CRM, Client Relations & Billing Records |
| **`conge-service`** | Spring Boot (Legacy) | `5555:8089` | Legacy Leave Module |
| **`contrat-service`** | Spring Boot (Legacy) | `2222:2222` | Employment Contract Records Management |
| **`frontend`** | React + Vite + CSS | `5173:5173` | Modern Admin & HR Employee Self-Service Dashboard |
| **`client-side`** | Angular Client | `4200:4200` | Additional Enterprise Portal Frontend |
| **`mongo`** | MongoDB 5.0 | `27017:27017` | Persistent Data Store for Authentication & User Claims |

---

## ⭐ Key Features

### 🔐 1. Authentication & Security (Auth Microservice)
- **JWT Authentication**: Access tokens (`24h` validity) and Refresh tokens (`7d` validity).
- **Role-Based Access Control (RBAC)**: Support for `ADMIN`, `HR`, `MANAGER`, and `EMPLOYEE` roles.
- **Seeded Admin Account**: Pre-configured admin credentials on initial boot (`admin@dayflow.com` / `Admin@123`).

### ⏰ 2. Attendance & Anomaly Engine (Attendance Microservice)
- **Check-in / Check-out Lifecycle**: Automatic status tagging (`PRESENT`, `LATE`, `EARLY_LEAVE`, `HALF_DAY`, `ABSENT`).
- **Deterministic Anomaly Engine**: Identifies missing check-outs, consecutive tardiness, and pattern anomalies.
- **Automated Alerts**: Real-time notification dispatches to managers upon anomaly detection.

### 📅 3. Leave & Team Availability Engine (Leave Microservice)
- **Multi-Type Leave Handling**: Support for Paid, Sick, and Unpaid Leave requests.
- **Overlap & Availability Engine**: Calculates team presence percentage and detects potential availability risks before leave approval.
- **Impact Scoring**: Evaluates risk levels (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).

### 📊 4. HR Operational Intelligence (Intelligence Microservice)
- **Executive HR Action Feed**: Unifies live operational signals across attendance, leave, and payroll into a prioritized operational dashboard.
- **Priority Ranking Engine**: Calculates urgency scores so HR teams immediately see critical items requiring attention.

### 💰 5. Payroll Management (Payroll Microservice)
- **Salary Computation**: Calculates base salary, bonuses, deductions, and net salary.
- **Payslip Generation & Notification**: Generates payslip records and notifies employees automatically upon disbursement.

---

## 🛠 Prerequisites

Ensure you have the following installed on your machine:
- **Docker** (v20.10+) & **Docker Compose** (v2.0+)
- **Java Development Kit (JDK 8 or 17)**
- **Apache Maven** (v3.8+)
- **Node.js** (v18+) & **npm** (v9+)

---

## 🚀 Getting Started

### Option A: Running with Docker Compose (Recommended)

The easiest way to launch the complete DAYFLOW platform (all microservices, Eureka, Zipkin, MongoDB, and Frontend) is using `docker-compose`.

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-org/hrms-microservice-odoo.git
   cd hrms-microservice-odoo
   ```

2. **Build and start all containers**:
   ```bash
   docker-compose up -d --build
   ```

3. **Verify running services**:
   ```bash
   docker-compose ps
   ```

4. **Access the applications**:
   - **React HR Dashboard**: [http://localhost:5173](http://localhost:5173)
   - **Angular Client Portal**: [http://localhost:4200](http://localhost:4200)
   - **Eureka Service Registry**: [http://localhost:8761](http://localhost:8761)
   - **API Gateway**: [http://localhost:8765](http://localhost:8765)
   - **Zipkin Tracing UI**: [http://localhost:9411](http://localhost:9411)

5. **Stop all services**:
   ```bash
   docker-compose down
   ```

---

### Option B: Running Services Locally

If you prefer running services individually for development and debugging:

#### 1. Start Prerequisites
Ensure MongoDB is running locally on port `27017`.

#### 2. Build Java Microservices
Run the root Maven build to compile all Spring Boot microservices:
```bash
mvn clean install -DskipTests
```

#### 3. Start Core Infrastructure Services (Order Matters)
1. **Discovery Service** (Eureka):
   ```bash
   cd discovery-service
   mvn spring-boot:run
   ```
2. **Zipkin Service**:
   ```bash
   cd zipkin-service
   mvn spring-boot:run
   ```
3. **Gateway Service**:
   ```bash
   cd gateway-service
   mvn spring-boot:run
   ```

#### 4. Start Auth & Core Business Microservices
- **Auth Service**:
  ```bash
  cd auth-service
  npm install
  npm run dev
  ```
- **Employee Service**: `cd employee-service && mvn spring-boot:run`
- **Attendance Service**: `cd attendance-service && mvn spring-boot:run`
- **Leave Service**: `cd leave-service && mvn spring-boot:run`
- **Payroll Service**: `cd payroll-service && mvn spring-boot:run`
- **Intelligence Service**: `cd intelligence-service && mvn spring-boot:run`
- **Notification Service**: `cd notification-service && mvn spring-boot:run`

#### 5. Start Frontend UI
```bash
cd frontend
npm install
npm run dev
```

---

## 🔒 Security & Default Credentials

The platform uses JWT-based authentication across all microservices.

### Default Admin Credentials (Seeded)
- **Email**: `admin@dayflow.com`
- **Password**: `Admin@123`
- **Role**: `ADMIN`

### Internal Service-to-Service Keys
For inter-service communication (e.g. Attendance/Leave notifying Notification Service), requests require the header:
```http
X-Internal-Api-Key: dayflow-internal-notify-key
```

---

## 📂 Directory Structure

```
hrms-microservice-odoo/
├── account-service/        # Spring Boot Accounting Microservice
├── attendance-service/     # Spring Boot Attendance & Anomaly Detection
├── auth-service/           # Node.js + Express + MongoDB JWT Auth
├── client-side/            # Angular Frontend Portal
├── conge-service/          # Legacy Spring Boot Leave Module
├── contrat-service/        # Spring Boot Employment Contracts
├── customer-service/       # Spring Boot Customer Management
├── discovery-service/      # Netflix Eureka Discovery Registry
├── employee-service/       # Spring Boot Employee Lifecycle Management
├── frontend/               # React + Vite Modern HR Dashboard UI
├── gateway-service/        # Spring Cloud API Gateway
├── intelligence-service/   # Operational HR Insights & Action Feed
├── leave-service/          # Spring Boot Leave Balances & Availability
├── notification-service/   # Spring Boot Notification Dispatcher
├── payroll-service/        # Spring Boot Salary & Payslip Engine
├── position-service/       # Spring Boot Job Positions & Roles
├── recruitement-service/   # Spring Boot Candidate & Hiring Pipeline
├── zipkin-service/         # Distributed Tracing Service
├── docker-compose.yml      # Orchestration definition for all 18 services
├── pom.xml                 # Root Parent Maven POM
└── README.md               # Project documentation
```

---

## 📄 License & Contributing

This project is created for the DAYFLOW HRMS Platform. All rights reserved.

Contributions, feature suggestions, and pull requests are welcome! Please ensure all unit tests pass before submitting a pull request:
```bash
mvn test
```
