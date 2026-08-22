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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-[#1B2420] tracking-tight">
              Enterprise Admin Console
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#24503F] text-white">
              ADMINISTRATOR
            </span>
          </div>
          <p className="text-xs text-[#66716A] mt-0.5">
            Microservice infrastructure topology, telemetry coordination, and HR decision engine.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={refreshIntelligence}
            className="text-xs font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh Telemetry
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
          <h2 className="text-base font-bold text-[#1B2420] flex items-center gap-2">
            <Server className="w-4 h-4 text-[#24503F]" /> Microservice Mesh & Edge Router Topology
          </h2>
          <span className="text-xs text-[#66716A]">9 of 9 Services Healthy</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((svc) => (
            <div
              key={svc.name}
              className="p-4 rounded-2xl bg-white border border-[#E4E1D3] shadow-2xs hover:border-[#24503F] transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xs font-bold text-[#1B2420]">{svc.name}</h3>
                  <p className="text-[10px] font-mono text-[#66716A]">{svc.path}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#3E8368] bg-[#DFEAE3] px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" /> {svc.status}
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-[#E4E1D3]/60 flex items-center justify-between text-[11px] text-[#66716A]">
                <span>Port: <strong className="font-mono text-[#1B2420]">{svc.port}</strong></span>
                <span>{svc.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
