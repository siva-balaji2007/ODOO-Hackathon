import React, { useState } from "react";
import { Building, Shield, Users, Bell, Lock, Key, Check, ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { useNotification } from "../../context/NotificationContext";

export function AdminSettings({ onNavigate }) {
  const { addToast } = useNotification();
  const [orgName, setOrgName] = useState("Acme Technologies Corp.");
  const [tenantId] = useState("tenant_acme_8921");
  const [domain] = useState("acme.dayflow.io");
  const [activeTab, setActiveTab] = useState("organization");

  const handleSave = (e) => {
    e.preventDefault();
    addToast("Workspace configuration saved successfully.", "success");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <button
            onClick={() => onNavigate("admin-dashboard")}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#66716A] hover:text-[#1B2420] mb-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Admin Console
          </button>
          <h1 className="text-xl font-bold text-[#1B2420] tracking-tight">
            Workspace & Multi-Tenant Settings
          </h1>
          <p className="text-xs text-[#66716A]">
            Configure enterprise tenant organization, RBAC permissions, and notification webhooks.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#E4E1D3] pb-2">
        {[
          { id: "organization", label: "Organization Profile", icon: Building },
          { id: "roles", label: "Users & Roles", icon: Users },
          { id: "security", label: "Security & API Keys", icon: Lock },
          { id: "notifications", label: "Notification Channels", icon: Bell },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#24503F] text-white shadow-2xs"
                  : "bg-white text-[#66716A] hover:bg-[#FAFAF7] hover:text-[#1B2420] border border-[#E4E1D3]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      {activeTab === "organization" && (
        <div className="p-6 rounded-3xl bg-white border border-[#E4E1D3] max-w-2xl space-y-4">
          <h2 className="text-sm font-bold text-[#1B2420]">Tenant Organization Details</h2>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1B2420] mb-1">Company Name</label>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1B2420] mb-1">Tenant ID</label>
                <input
                  type="text"
                  disabled
                  value={tenantId}
                  className="w-full px-3.5 py-2.5 text-xs bg-[#E4E1D3]/30 border border-[#E4E1D3] rounded-xl text-[#66716A] font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1B2420] mb-1">Custom SaaS Domain</label>
                <input
                  type="text"
                  disabled
                  value={domain}
                  className="w-full px-3.5 py-2.5 text-xs bg-[#E4E1D3]/30 border border-[#E4E1D3] rounded-xl text-[#66716A] font-mono"
                />
              </div>
            </div>
            <div className="pt-2">
              <Button type="submit" variant="primary" size="md">
                Save Organization Changes
              </Button>
            </div>
          </form>
        </div>
      )}

      {activeTab === "roles" && (
        <div className="p-6 rounded-3xl bg-white border border-[#E4E1D3] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1B2420]">Role-Based Access Control (RBAC)</h2>
            <span className="text-xs text-[#66716A]">3 Defined Roles</span>
          </div>
          <div className="divide-y divide-[#E4E1D3] border border-[#E4E1D3] rounded-2xl overflow-hidden text-xs">
            <div className="p-4 bg-[#FAFAF7] font-semibold text-[#1B2420] flex items-center justify-between">
              <div>
                <strong className="block text-sm">EMPLOYEE</strong>
                <span className="text-[#66716A]">Personal attendance punch-in/out, leave requests, own salary view, personal notifications.</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#DFEAE3] text-[#24503F] font-bold">Standard</span>
            </div>
            <div className="p-4 bg-white font-semibold text-[#1B2420] flex items-center justify-between">
              <div>
                <strong className="block text-sm">HR</strong>
                <span className="text-[#66716A]">Full workforce attendance monitoring, leave approvals with impact check, payroll variance reviews, operational intelligence engine.</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#D97706] font-bold">Operations Lead</span>
            </div>
            <div className="p-4 bg-white font-semibold text-[#1B2420] flex items-center justify-between">
              <div>
                <strong className="block text-sm">ADMIN</strong>
                <span className="text-[#66716A]">Full HR control center plus system infrastructure mesh, user management, and workspace settings.</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F6E0D7] text-[#BE5238] font-bold">System Admin</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "security" && (
        <div className="p-6 rounded-3xl bg-white border border-[#E4E1D3] max-w-2xl space-y-4">
          <h2 className="text-sm font-bold text-[#1B2420]">Security & Internal Gateway Secret</h2>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">JWT Secret Algorithm</label>
              <input
                type="text"
                disabled
                value="HS256 (256-bit symmetric signature)"
                className="w-full px-3.5 py-2.5 bg-[#E4E1D3]/30 border border-[#E4E1D3] rounded-xl text-[#66716A] font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">Internal Inter-Service Key</label>
              <input
                type="text"
                disabled
                value="dayflow-internal-notify-key"
                className="w-full px-3.5 py-2.5 bg-[#E4E1D3]/30 border border-[#E4E1D3] rounded-xl text-[#66716A] font-mono"
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === "notifications" && (
        <div className="p-6 rounded-3xl bg-white border border-[#E4E1D3] max-w-2xl space-y-4">
          <h2 className="text-sm font-bold text-[#1B2420]">Automated Operational Triggers</h2>
          <div className="space-y-3 text-xs">
            <label className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded text-[#24503F]" />
              <span>Send instant alert to HR when department availability falls below 50%</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded text-[#24503F]" />
              <span>Flag compensation adjustments exceeding 15% variance for mandatory HR review</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded text-[#24503F]" />
              <span>Trigger attendance anomaly on 3 repeated late check-ins in 5 days</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
