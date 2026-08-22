import React, { useState, useEffect } from "react";
import { ShieldCheck, Plus, UserPlus, Mail, Lock, User, CheckCircle2, AlertCircle, RefreshCw, ArrowLeft, Clock } from "lucide-react";
import { authApi } from "../../services/authApi";
import { Button } from "../../components/ui/Button";

export function AdminHrUsers({ onNavigate }) {
  const [hrUsers, setHrUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  // Form fields for provisioning HR user
  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const fetchHrUsers = async () => {
    setLoading(true);
    try {
      const users = await authApi.getHrUsers();
      setHrUsers(users || []);
    } catch (err) {
      console.error("Failed to fetch HR users:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHrUsers();
  }, []);

  const handleProvisionHr = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      const res = await authApi.provisionHr(employeeId, email, password, name);
      if (res && (res.success || res.user)) {
        setMessage({ type: "success", text: `HR account provisioned successfully for ${email}!` });
        setModalOpen(false);
        setEmployeeId("");
        setEmail("");
        setPassword("");
        setName("");
        await fetchHrUsers();
      } else {
        setMessage({ type: "error", text: res?.message || "Failed to provision HR account." });
      }
    } catch (err) {
      setMessage({ type: "error", text: err.message || "An error occurred during HR provisioning." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#4F46E5] uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" /> Security & Access Management
          </div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">HR Account Provisioning</h1>
          <p className="text-xs text-[#64748B] mt-1">
            Provision and manage dedicated HR Specialist accounts. Only IT Administrators can create HR credentials.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchHrUsers}
            className="p-2.5 rounded-xl border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#64748B] transition-colors cursor-pointer"
            title="Refresh list"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>

          <Button
            variant="primary"
            size="md"
            onClick={() => setModalOpen(true)}
            className="font-bold shadow-md"
          >
            <UserPlus className="w-4 h-4 mr-1.5" /> Provision HR User
          </Button>
        </div>
      </div>

      {/* Alert Message */}
      {message && (
        <div
          className={`p-4 rounded-xl border text-xs font-semibold flex items-center justify-between animate-fade-in ${
            message.type === "success"
              ? "bg-[#ECFDF5] border-[#10B981]/30 text-[#047857]"
              : "bg-[#FEF2F2] border-[#EF4444]/30 text-[#B91C1C]"
          }`}
        >
          <div className="flex items-center gap-2">
            {message.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {message.text}
          </div>
          <button onClick={() => setMessage(null)} className="text-xs opacity-70 hover:opacity-100">
            ✕
          </button>
        </div>
      )}

      {/* HR Users Table & Provisioning History */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#4F46E5]" />
            <h2 className="text-sm font-bold text-[#0F172A]">Provisioning History & Active HR Roster</h2>
          </div>
          <span className="text-xs font-semibold text-[#64748B] bg-[#F1F5F9] px-2.5 py-1 rounded-full">
            Total: {hrUsers.length} HR User(s)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAFC] text-[#64748B] font-bold uppercase tracking-wider border-b border-[#E2E8F0]">
              <tr>
                <th className="py-3.5 px-5">Employee ID</th>
                <th className="py-3.5 px-5">Full Name</th>
                <th className="py-3.5 px-5">Email Address</th>
                <th className="py-3.5 px-5">Role</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5">Date Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#64748B]">
                    Loading HR accounts & provisioning history...
                  </td>
                </tr>
              ) : hrUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#64748B]">
                    No HR accounts provisioned yet. Click <strong>Provision HR User</strong> to create one.
                  </td>
                </tr>
              ) : (
                hrUsers.map((user) => (
                  <tr key={user.userId || user.id || user.email} className="hover:bg-[#F8FAFC] transition-colors">
                    <td className="py-4 px-5 font-bold text-[#0F172A] font-mono">{user.employeeId}</td>
                    <td className="py-4 px-5 font-semibold text-[#0F172A]">{user.name || user.username || "HR Specialist"}</td>
                    <td className="py-4 px-5 font-medium text-[#475569]">{user.email}</td>
                    <td className="py-4 px-5">
                      <span className="px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#4F46E5] font-bold text-[11px] border border-[#6366F1]/20">
                        {user.role || "HR"}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#047857] font-bold text-[11px] border border-[#10B981]/20">
                        {user.status || "ACTIVE"}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-[#64748B]">
                      {user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "System Default"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* HR Provisioning Modal Dialog */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl border border-[#E2E8F0] p-6 shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A]">Provision HR Account</h3>
                  <p className="text-[11px] text-[#64748B]">Create new authorized HR Specialist account</p>
                </div>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-[#64748B] hover:text-[#0F172A] p-1 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleProvisionHr} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Employee ID</label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    placeholder="HR2002"
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">HR Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hr.specialist@dayflow.io"
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Temporary Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#4F46E5]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Full Name (Optional)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Priya Sharma"
                  className="w-full px-3 py-2.5 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#4F46E5]"
                />
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-end gap-2">
                <Button variant="ghost" size="md" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md" loading={submitting}>
                  Provision HR Account
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
