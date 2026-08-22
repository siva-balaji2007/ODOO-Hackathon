import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, ArrowRight, ArrowLeft, Sparkles, CheckCircle2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from = location.state?.from?.pathname;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      const userRole = user?.role || (user?.isAdmin ? "ADMIN" : "EMPLOYEE");
      
      if (from && from !== "/login" && from !== "/signup") {
        navigate(from, { replace: true });
      } else {
        if (userRole === "ADMIN") navigate("/admin/dashboard", { replace: true });
        else if (userRole === "HR") navigate("/hr/dashboard", { replace: true });
        else navigate("/employee/dashboard", { replace: true });
      }
    } catch (err) {
      setError(err.message || "Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden selection:bg-[#4F46E5] selection:text-white">
      {/* Dynamic Ambient Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4F46E5]/20 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/15 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: "3s" }} />

      <div className="w-full max-w-4xl bg-[#1E293B]/90 backdrop-blur-xl rounded-3xl border border-[#334155] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 relative z-10 transition-all duration-300">
        
        {/* Left Side: Brand Visual & Highlights */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#0F172A] to-[#1E293B] p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#334155] relative">
          <div>
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white transition-all hover:-translate-x-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>

            <div className="flex items-center gap-3 mb-8 group cursor-pointer" onClick={() => navigate("/")}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-black text-xl shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                D
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-white group-hover:text-[#818CF8] transition-colors">DAYFLOW</h1>
                <p className="text-[11px] text-[#818CF8] font-semibold uppercase tracking-wider">SaaS Operational HRMS</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4F46E5]/20 border border-[#6366F1]/30 text-[#818CF8] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" /> Operational Intelligence
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Welcome back to your command center.
              </h2>
              <p className="text-xs text-white/70 leading-relaxed">
                Log in to monitor workforce operations, evaluate risk telemetry, and manage team workflows.
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-medium text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#818CF8]" /> Cross-Domain Risk Engine
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#818CF8]" /> Real-time Attendance & Leave Correlation
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-white/80">
              <CheckCircle2 className="w-4 h-4 text-[#818CF8]" /> Deterministic Safe Payroll Updates
            </div>
          </div>
        </div>

        {/* Right Side: Sign-In Form */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center bg-[#0F172A]/80">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-white mb-1">Sign In</h3>
            <p className="text-xs text-white/60">Enter your workspace credentials to access your portal.</p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-[#DC2626]/20 border border-[#DC2626]/40 text-[#FCA5A5] text-xs font-semibold animate-fade-in">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="group">
              <label className="block text-xs font-semibold text-white/80 mb-1.5 group-focus-within:text-[#818CF8] transition-colors">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-white/40 group-focus-within:text-[#818CF8] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@dayflow.io"
                  className="w-full pl-10 pr-4 py-3 text-xs bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 focus:bg-white/10 transition-all duration-200"
                />
              </div>
            </div>

            <div className="group">
              <label className="block text-xs font-semibold text-white/80 mb-1.5 group-focus-within:text-[#818CF8] transition-colors">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-white/40 group-focus-within:text-[#818CF8] absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 text-xs bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 focus:bg-white/10 transition-all duration-200"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-xl text-xs font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 group"
            >
              {loading ? "Signing in..." : "Sign In to Portal"} 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="text-center text-xs text-white/60 mt-8">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-[#818CF8] font-bold hover:underline cursor-pointer transition-colors hover:text-white"
            >
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
