import React, { useState } from "react";
import { Mail, Lock, ArrowRight, ShieldCheck, UserCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";

export function Login({ onNavigateRegister }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (demoType) => {
    if (demoType === "hr") {
      setEmail("priya@dayflow.io");
      setPassword("password123");
    } else {
      setEmail("arun@dayflow.io");
      setPassword("password123");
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
            <p className="text-xs text-[#66716A]">Operational Intelligence HRMS</p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-[#1B2420] mb-1">Sign in to your account</h2>
        <p className="text-xs text-[#66716A] mb-6">Access your workday portal or HR control center</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-[#F6E0D7] text-[#BE5238] text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@dayflow.io"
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

          <Button type="submit" variant="primary" loading={loading} className="w-full py-2.5">
            Sign In <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </form>

        {/* Demo Quick Logins */}
        <div className="mt-6 pt-6 border-t border-[#E4E1D3]">
          <span className="text-[10px] font-bold text-[#9AA39C] uppercase tracking-wider block mb-2 text-center">
            Hackathon Quick Demo Logins
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickDemo("emp")}
              className="p-2.5 rounded-xl border border-[#E4E1D3] bg-[#FAFAF7] hover:bg-[#DFEAE3] text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#24503F]">
                <UserCheck className="w-3.5 h-3.5" /> Employee
              </div>
              <p className="text-[10px] text-[#66716A]">arun@dayflow.io</p>
            </button>

            <button
              onClick={() => handleQuickDemo("hr")}
              className="p-2.5 rounded-xl border border-[#E4E1D3] bg-[#FAFAF7] hover:bg-[#DFEAE3] text-left transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#24503F]">
                <ShieldCheck className="w-3.5 h-3.5" /> HR Manager
              </div>
              <p className="text-[10px] text-[#66716A]">priya@dayflow.io</p>
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-[#66716A] mt-6">
          Don't have an account?{" "}
          <button
            onClick={onNavigateRegister}
            className="text-[#24503F] font-bold hover:underline cursor-pointer"
          >
            Register Employee / HR
          </button>
        </p>
      </div>
    </div>
  );
}
