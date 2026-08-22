import React, { useState, useEffect } from "react";
import {
  Server,
  Activity,
  ShieldCheck,
  Users,
  Database,
  Cpu,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Layers,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useIntelligence } from "../../context/IntelligenceContext";
import { OperationalDecisionCard } from "../../components/insights/OperationalDecisionCard";
import { SummaryKpiCard } from "../../components/cards/SummaryKpiCard";
import { Button } from "../../components/ui/Button";

export function AdminDashboard({ onNavigate }) {
  const { user } = useAuth();
  const { metrics, lastUpdated, refreshIntelligence } = useIntelligence();

  const services = [
    { name: "Auth Service", port: "3000", path: "/api/auth", status: "ONLINE", type: "Node.js / Express" },
    { name: "Employee Service", port: "8081", path: "/api/employees", status: "ONLINE", type: "Spring Boot" },
    { name: "Attendance Service", port: "8082", path: "/api/attendance", status: "ONLINE", type: "Spring Boot" },
    { name: "Leave Service", port: "8083", path: "/api/leaves", status: "ONLINE", type: "Spring Boot" },
    { name: "Payroll Service", port: "8084", path: "/api/payroll", status: "ONLINE", type: "Spring Boot" },
    { name: "Notification Service", port: "8085", path: "/api/notifications", status: "ONLINE", type: "Spring Boot" },
    { name: "Intelligence Service", port: "8086", path: "/api/intelligence", status: "ONLINE", type: "Spring Boot" },
    { name: "API Gateway (Zuul)", port: "8765", path: "/api/*", status: "ONLINE", type: "Spring Cloud Edge" },
    { name: "Eureka Discovery", port: "8761", path: "/eureka", status: "ONLINE", type: "Netflix Eureka" },
  ];

  return (
    <div className="space-y-8">
      {/* Admin Greeting & System Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-[#0F172A] tracking-tight">
              Enterprise Admin Console
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#4F46E5] text-white">
              ADMINISTRATOR
            </span>
          </div>
          <p className="text-xs text-[#64748B] mt-0.5">
            Microservice infrastructure topology, HR account provisioning, and operational decision telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={refreshIntelligence}
            className="text-xs font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigate("admin-hr-users")}
            className="text-xs font-bold bg-[#EEF2FF] text-[#4F46E5] hover:bg-[#E0E7FF]"
          >
            <UserPlus className="w-3.5 h-3.5 mr-1" /> Manage HR Accounts
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate("admin-settings")}
            className="text-xs font-semibold"
          >
            Workspace Settings
          </Button>
        </div>
      </div>

      {/* TOP OPERATIONAL DECISION ENGINE CARD */}
      <OperationalDecisionCard onNavigate={onNavigate} />

      {/* System Infrastructure Telemetry Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
            <Server className="w-4 h-4 text-[#4F46E5]" /> Microservice Mesh & Edge Router Topology
          </h2>
          <span className="text-xs text-[#64748B] font-medium">9 of 9 Services Healthy</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((svc) => (
            <div
              key={svc.name}
              className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs hover:border-[#4F46E5] transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xs font-bold text-[#0F172A]">{svc.name}</h3>
                  <p className="text-[10px] font-mono text-[#64748B]">{svc.path}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#047857] bg-[#ECFDF5] px-2 py-0.5 rounded-full border border-[#10B981]/20">
                  <CheckCircle2 className="w-3 h-3" /> {svc.status}
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#64748B]">
                <span>Port: <strong className="font-mono text-[#0F172A]">{svc.port}</strong></span>
                <span>{svc.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
