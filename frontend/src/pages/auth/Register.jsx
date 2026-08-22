import React, { useState } from "react";
import { Mail, Lock, User, Hash, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export function Register({ onNavigateLogin }) {
  const { register } = useAuth();
  const [employeeId, setEmployeeId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Employee");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register(employeeId, email, password, role);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E4E1D3] p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#24503F] to-[#3E8368] flex items-center justify-center text-white font-bold text-xl shadow-xs">
            D
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#1B2420] tracking-tight">DAYFLOW</h1>
            <p className="text-xs text-[#66716A]">Account Registration</p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-[#1B2420] mb-1">Create your account</h2>
        <p className="text-xs text-[#66716A] mb-6">Enter your details to join your company workforce</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Employee ID</label>
            <div className="relative">
              <Hash className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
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
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Work Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="arun@dayflow.io"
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] placeholder-[#9AA39C] focus:outline-none focus:border-[#24503F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] focus:outline-none focus:border-[#24503F]"
            >
              <option value="Employee">Employee Persona</option>
              <option value="HR">HR Manager Persona</option>
            </select>
          </div>

          <Button type="submit" variant="primary" loading={loading} className="w-full py-2.5">
            Register Account <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        <p className="text-center text-xs text-[#66716A] mt-6">
          Already registered?{" "}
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
