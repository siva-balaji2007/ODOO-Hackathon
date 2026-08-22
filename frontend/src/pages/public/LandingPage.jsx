import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldAlert,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  Calendar,
  DollarSign,
  Users,
  Activity,
  Layers,
  Lock,
  ChevronRight,
  Menu,
  X,
  Server,
  Zap,
  TrendingDown,
  AlertTriangle,
} from "lucide-react";
import { Button } from "../../components/ui/Button";

export function LandingPage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#4F46E5] selection:text-white overflow-x-hidden">
      {/* 1. STICKY NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#E2E8F0] transition-all duration-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#7C3AED] flex items-center justify-center text-white font-black text-lg shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              D
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
                DAYFLOW
              </span>
              <span className="hidden sm:inline-block ml-2 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#EEF2FF] text-[#4F46E5] rounded-full border border-[#6366F1]/20">
                SaaS HRMS
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#64748B]">
            <a href="#product" className="hover:text-[#4F46E5] transition-colors hover:-translate-y-0.5 transform inline-block">Product</a>
            <a href="#intelligence" className="hover:text-[#4F46E5] transition-colors flex items-center gap-1.5 hover:-translate-y-0.5 transform inline-block">
              Intelligence <span className="w-2 h-2 rounded-full bg-[#6366F1] animate-ping" />
            </a>
            <a href="#features" className="hover:text-[#4F46E5] transition-colors hover:-translate-y-0.5 transform inline-block">Features</a>
            <a href="#workflow" className="hover:text-[#4F46E5] transition-colors hover:-translate-y-0.5 transform inline-block">How it works</a>
            <a href="#architecture" className="hover:text-[#4F46E5] transition-colors hover:-translate-y-0.5 transform inline-block">Security</a>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-bold text-[#0F172A] hover:text-[#4F46E5] transition-all hover:bg-[#EEF2FF]/60 rounded-xl cursor-pointer"
            >
              Sign In
            </Link>
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate("/signup")}
              className="font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all bg-[#4F46E5] hover:bg-[#4338CA] text-white"
            >
              Get Started <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#64748B] hover:text-[#0F172A] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E2E8F0] px-4 pt-3 pb-6 space-y-3 animate-fade-in">
            <a
              href="#product"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#0F172A] hover:text-[#4F46E5]"
            >
              Product
            </a>
            <a
              href="#intelligence"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#0F172A] hover:text-[#4F46E5]"
            >
              Intelligence Layer
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#0F172A] hover:text-[#4F46E5]"
            >
              Features
            </a>
            <a
              href="#workflow"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#0F172A] hover:text-[#4F46E5]"
            >
              How it works
            </a>
            <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
              <Button variant="outline" size="md" onClick={() => navigate("/login")}>
                Sign In
              </Button>
              <Button variant="primary" size="md" onClick={() => navigate("/signup")}>
                Get Started
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        {/* Background Decorative Gradient Blobs */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-[#4F46E5]/15 via-[#7C3AED]/10 to-transparent blur-3xl rounded-full pointer-events-none animate-float" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-xs font-bold uppercase tracking-wider mb-6 border border-[#6366F1]/20 shadow-xs hover:scale-105 transition-transform cursor-pointer">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            HR Operations, Intelligently Connected
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto leading-tight sm:leading-none">
            Run HR. <br />
            <span className="bg-gradient-to-r from-[#4F46E5] via-[#7C3AED] to-[#4F46E5] bg-clip-text text-transparent">
              See what matters.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#64748B] max-w-2xl mx-auto mt-6 leading-relaxed">
            DAYFLOW brings employee operations, attendance, leave, and payroll into one unified HR platform — then automatically surfaces the operational risks that require your immediate action.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate("/signup")}
              className="w-full sm:w-auto font-bold px-8 py-3.5 text-base shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all bg-[#4F46E5] hover:bg-[#4338CA] text-white"
            >
              Get Started Free <ArrowRight className="w-5 h-5 ml-1.5" />
            </Button>
            <a
              href="#intelligence"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-[#E2E8F0] text-[#0F172A] bg-white hover:bg-[#F8FAFC] hover:border-[#4F46E5]/50 font-bold text-base shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2"
            >
              See How It Works <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
            </a>
          </div>

          {/* Interactive Hero Telemetry Card */}
          <div className="mt-14 max-w-5xl mx-auto rounded-3xl p-2.5 sm:p-3 bg-gradient-to-b from-[#E2E8F0] to-[#E2E8F0]/30 border border-[#E2E8F0] shadow-2xl transition-all duration-500 hover:shadow-3xl hover:border-[#4F46E5]/40 group">
            <div className="rounded-2xl bg-[#0F172A] text-white p-6 sm:p-8 text-left border border-[#1E293B] overflow-hidden relative shadow-inner">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#DC2626] animate-pulse" />
                  <span className="w-3 h-3 rounded-full bg-[#D97706]" />
                  <span className="w-3 h-3 rounded-full bg-[#059669]" />
                  <span className="text-xs font-mono text-white/50 ml-3">dayflow.internal/hr/command-center</span>
                </div>
                <span className="text-xs font-bold bg-[#DC2626]/20 text-[#FCA5A5] px-3 py-1 rounded-full border border-[#DC2626]/40 shadow-xs">
                  CRITICAL INCIDENT DETECTED
                </span>
              </div>

              {/* Preview Content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#818CF8] flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#818CF8] animate-pulse" />
                    Cross-Domain Operational Decision Engine
                  </div>
                  <h3 className="text-2xl font-black text-white group-hover:text-[#A5B4FC] transition-colors">
                    Engineering Team Capacity at Critical Risk (82/100)
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Engineering availability will drop to <strong>40%</strong> during Aug 25–27, compounded by <strong>3 repeated late attendance anomalies</strong> and <strong>1 pending +25% salary review</strong>.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold text-white/90 border border-white/15 hover:bg-white/20 transition-all cursor-default">
                      Team Availability: 40% (40 pts)
                    </span>
                    <span className="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold text-white/90 border border-white/15 hover:bg-white/20 transition-all cursor-default">
                      Attendance Pattern: 3 Anomalies (25 pts)
                    </span>
                    <span className="px-3 py-1 rounded-xl bg-white/10 text-xs font-semibold text-white/90 border border-white/15 hover:bg-white/20 transition-all cursor-default">
                      Payroll Variance: +25% (20 pts)
                    </span>
                  </div>
                </div>

                <div className="md:col-span-4 bg-white/10 p-5 rounded-2xl border border-white/15 text-center space-y-3 hover:bg-white/15 transition-all">
                  <div className="text-xs text-white/70 font-semibold uppercase">Operational Risk Gauge</div>
                  <div className="text-5xl font-black text-white font-mono tracking-tight">82<span className="text-xl text-white/40">/100</span></div>
                  <div className="text-xs text-[#FCA5A5] font-bold">CRITICAL CAPACITY RISK</div>
                  <button
                    onClick={() => navigate("/login")}
                    className="w-full py-2.5 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 cursor-pointer transition-all flex items-center justify-center gap-1.5"
                  >
                    Take Recommended Action <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM VS SOLUTION CARDS */}
      <section id="product" className="py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">The Paradigm Shift</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-2">
              Why Traditional HRMS Fails High-Growth Teams
            </p>
            <p className="text-base text-[#64748B] mt-3">
              Standard tools only record passive databases. DAYFLOW is an active Operational Decision Engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Traditional HRMS */}
            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#DC2626]/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-5 group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                  ✕
                </div>
                <h3 className="text-xl font-bold text-[#0F172A]">Traditional HR Systems of Record</h3>
              </div>
              <ul className="space-y-3.5 text-sm text-[#64748B]">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#DC2626] font-bold mt-0.5">•</span>
                  <span><strong>Siloed Modules:</strong> Attendance, leave, and payroll live in disconnected tables without any correlation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#DC2626] font-bold mt-0.5">•</span>
                  <span><strong>Passive Logging:</strong> HR must manually open dozens of screens to calculate whether a team can afford a leave.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#DC2626] font-bold mt-0.5">•</span>
                  <span><strong>Alert Overload:</strong> Floods inboxes with 20 disconnected notifications with zero prioritization or context.</span>
                </li>
              </ul>
            </div>

            {/* DAYFLOW Solution */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white border border-[#334155] hover:border-[#6366F1] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 space-y-5 shadow-lg group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#4F46E5] text-white flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#A5B4FC] transition-colors">DAYFLOW Operational Intelligence</h3>
              </div>
              <ul className="space-y-3.5 text-sm text-white/90">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#818CF8] font-bold mt-0.5">•</span>
                  <span><strong>Cross-Domain Correlation:</strong> Intersects attendance anomalies, capacity ratios, and payroll variances in real time.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#818CF8] font-bold mt-0.5">•</span>
                  <span><strong>Deterministic Risk Scoring (0–100):</strong> Ranks operational risk from LOW to CRITICAL with complete point transparency.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#818CF8] font-bold mt-0.5">•</span>
                  <span><strong>Action-Oriented HR Command:</strong> Answers <em>"What happened? Why? Impact? What should HR do?"</em> with 1-click execution.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OPERATIONAL INTELLIGENCE DECISION MATRIX */}
      <section id="intelligence" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4F46E5] bg-[#EEF2FF] px-3 py-1 rounded-full border border-[#6366F1]/30 shadow-xs">
              The DAYFLOW Differentiator
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-3">
              How the Cross-Domain Engine Works
            </h2>
            <p className="text-base text-[#64748B] mt-3">
              Continuous synthesis of operational telemetry across Attendance, Leave, and Payroll microservices.
            </p>
          </div>

          {/* Engine Workflow Diagram Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center mb-12">
            {[
              { num: 1, title: "DETECT", desc: "Raw telemetry from Attendance, Leave, & Payroll.", bg: "bg-[#EEF2FF]", text: "text-[#4F46E5]" },
              { num: 2, title: "CORRELATE", desc: "Cross-domain department intersection.", bg: "bg-[#FEF3C7]", text: "text-[#D97706]" },
              { num: 3, title: "SCORE (0–100)", desc: "Deterministic risk model calculation.", bg: "bg-[#FEF2F2]", text: "text-[#DC2626]" },
              { num: 4, title: "EXPLAIN", desc: "Breakdown: What Happened & Why.", bg: "bg-[#ECFDF5]", text: "text-[#059669]" },
              { num: 5, title: "RECOMMEND", desc: "1-click decisive HR action.", bg: "bg-[#4F46E5]", text: "text-white", dark: true },
            ].map((step, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer ${
                  step.dark ? "bg-[#4F46E5] text-white border-[#4F46E5]" : "bg-white border-[#E2E8F0] hover:border-[#4F46E5]/50"
                }`}
              >
                <div className={`w-8 h-8 mx-auto rounded-xl ${step.bg} ${step.text} flex items-center justify-center font-bold text-xs mb-2 shadow-xs`}>
                  {step.num}
                </div>
                <div className={`text-xs font-bold text-center ${step.dark ? "text-white" : "text-[#0F172A]"}`}>{step.title}</div>
                <p className={`text-[11px] text-center mt-1 ${step.dark ? "text-white/80" : "text-[#64748B]"}`}>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Interactive Decision Matrix Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E2E8F0] shadow-lg hover:shadow-2xl transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E2E8F0]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                  CRITICAL CASE STUDY
                </span>
                <h3 className="text-xl font-bold text-[#0F172A] mt-0.5">
                  Engineering Department Cascading Capacity Crisis
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#DC2626]/30 shadow-xs">
                Score: 82 / 100 — CRITICAL
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-6">
              {[
                { label: "What Happened?", val: "Engineering availability will fall to 40% during the requested leave period." },
                { label: "Why?", val: "5 team members unavailable + 3 repeated attendance anomalies + 1 pending +25% salary review." },
                { label: "Impact?", val: "Critical team capacity risk, sprint bottleneck, and increased overload on remaining engineers." },
                { label: "Recommended Action", val: "Review team coverage and pending leave before approving additional requests.", highlight: true },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`p-4.5 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
                    item.highlight ? "bg-[#EEF2FF] border-[#6366F1]/30" : "bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#4F46E5]/40"
                  }`}
                >
                  <div className={`text-xs font-bold uppercase mb-1.5 ${item.highlight ? "text-[#4F46E5]" : "text-[#64748B]"}`}>
                    {item.label}
                  </div>
                  <p className={`text-xs font-semibold ${item.highlight ? "text-[#0F172A] font-bold" : "text-[#0F172A]"}`}>
                    {item.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-end">
              <Button variant="primary" size="md" onClick={() => navigate("/login")} className="hover:-translate-y-0.5 transition-transform bg-[#4F46E5] text-white hover:bg-[#4338CA]">
                Launch HR Command Center <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE OVERVIEW CARDS */}
      <section id="features" className="py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#4F46E5]">Enterprise System of Record</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-2">
              Everything Your Workforce Needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, title: "Employee Directory", desc: "Centralized workforce profiles, role management, contact directory, and cross-service historical records.", bg: "bg-[#EEF2FF]", text: "text-[#4F46E5]" },
              { icon: Clock, title: "Attendance Tracking", desc: "One-touch punch-in/out, automated working hours computation, and proactive anomaly pattern detection.", bg: "bg-[#FEF3C7]", text: "text-[#D97706]" },
              { icon: Calendar, title: "Leave Management", desc: "Paid/Sick leave accruals, team availability impact simulations, and fast multi-tier approval workflows.", bg: "bg-[#ECFDF5]", text: "text-[#059669]" },
              { icon: DollarSign, title: "Payroll & Variance Engine", desc: "Transparent salary breakdown, safe update review queue, and automated audits for changes exceeding 15%.", bg: "bg-[#F3E8FF]", text: "text-[#7C3AED]" },
            ].map((feat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#4F46E5]/50 hover:bg-white hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer"
              >
                <div className={`w-11 h-11 rounded-2xl ${feat.bg} ${feat.text} flex items-center justify-center font-bold mb-4 shadow-xs group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                  <feat.icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">{feat.title}</h3>
                <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SECURITY CARDS */}
      <section id="architecture" className="py-20 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#818CF8]">
              Cloud Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Enterprise-Grade Microservice Security
            </h2>
            <p className="text-base text-white/70 mt-3">
              Independent microservices coordinated via API Gateway, Eureka Service Registry, and stateless JWT tokens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Lock, title: "Stateless JWT Security", desc: "Role-based access control (RBAC) securely verified at both the API Gateway and every internal microservice." },
              { icon: Server, title: "Fault Tolerant Resiliency", desc: "Decoupled services prevent cascading failures. If one service is updating, the rest of DAYFLOW stays 100% online." },
              { icon: Zap, title: "API Gateway Routing", desc: "Unified edge routing via Zuul/Spring Cloud Gateway on port 8765 with automated health checks and discovery." },
            ].map((card, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-[#818CF8]/60 hover:bg-white/10 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 space-y-3 group cursor-pointer"
              >
                <card.icon className="w-7 h-7 text-[#818CF8] group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-base font-bold text-white group-hover:text-[#A5B4FC] transition-colors">{card.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to experience Operational Intelligence?
          </h2>
          <p className="text-base text-white/80 mt-4 max-w-xl mx-auto">
            Join forward-thinking companies running workforce operations and risk mitigation with DAYFLOW.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate("/signup")}
              className="font-bold px-8 py-3.5 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all bg-[#4F46E5] text-white hover:bg-[#4338CA]"
            >
              Get Started Now <ArrowRight className="w-5 h-5 ml-1.5" />
            </Button>
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-3.5 rounded-xl border border-white/30 text-white hover:bg-white/15 font-bold transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              Sign In to Existing Portal
            </button>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="py-12 bg-white border-t border-[#E2E8F0] text-xs text-[#64748B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-6 h-6 rounded-lg bg-[#4F46E5] text-white flex items-center justify-center font-bold text-xs group-hover:scale-110 transition-transform">
              D
            </div>
            <span className="font-bold text-[#0F172A] text-sm group-hover:text-[#4F46E5] transition-colors">DAYFLOW</span>
            <span>— HR Operations, Intelligently Connected.</span>
          </div>
          <div>
            © {new Date().getFullYear()} DAYFLOW SaaS Platform. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
