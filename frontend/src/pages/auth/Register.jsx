import React, { useState } from "react";
import { Mail, Lock, User, Building, ArrowRight, ArrowLeft, Shield } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export function Register({ onNavigateLogin, onNavigateLanding }) {
  const { register } = useAuth();
  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("EMPLOYEE");
  const [orgName, setOrgName] = useState("Acme Corp");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(employeeId, email, password, role);
    } catch (err) {
      setError(err.message || "Registration failed. Please verify your details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E4E1D3] p-8 shadow-xl">
        {onNavigateLanding && (
          <button
            onClick={onNavigateLanding}
            className="mb-4 inline-flex items-center gap-1 text-xs font-semibold text-[#66716A] hover:text-[#1B2420] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
        )}

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#24503F] to-[#3E8368] flex items-center justify-center text-white font-black text-xl shadow-xs">
            D
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#1B2420] tracking-tight">DAYFLOW</h1>
            <p className="text-xs text-[#66716A]">SaaS Onboarding & Workspace Setup</p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-[#1B2420] mb-1">Create your account</h2>
        <p className="text-xs text-[#66716A] mb-6">Join your organization's DAYFLOW HRMS workspace</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-[#F6E0D7] border border-[#BE5238]/30 text-[#BE5238] text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Organization / Company</label>
            <div className="relative">
              <Building className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder="Company Name"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] placeholder-[#9AA39C] focus:outline-none focus:border-[#24503F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1B2420] mb-1">Employee ID</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="EMP1001"
                  className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] placeholder-[#9AA39C] focus:outline-none focus:border-[#24503F]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1B2420] mb-1">Account Role</label>
              <div className="relative">
                <Shield className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] focus:outline-none focus:border-[#24503F] appearance-none"
                >
                  <option value="EMPLOYEE">Employee</option>
                  <option value="HR">HR Team</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Work Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] placeholder-[#9AA39C] focus:outline-none focus:border-[#24503F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] placeholder-[#9AA39C] focus:outline-none focus:border-[#24503F]"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" loading={loading} className="w-full py-2.5 mt-2 font-bold">
            Create Account & Launch Workspace <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        <p className="text-center text-xs text-[#66716A] mt-6">
          Already have an account?{" "}
          <button
            onClick={onNavigateLogin}
            className="text-[#24503F] font-bold hover:underline cursor-pointer"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
}
