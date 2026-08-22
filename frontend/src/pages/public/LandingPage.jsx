import React, { useState } from "react";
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

export function LandingPage({ onNavigateLogin, onNavigateSignup, onEnterApp }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("intelligence");

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1B2420] selection:bg-[#24503F] selection:text-white">
      {/* 1. STICKY NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#E4E1D3] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#24503F] to-[#3E8368] flex items-center justify-center text-white font-black text-lg shadow-xs">
              D
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-[#1B2420]">
                DAYFLOW
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#DFEAE3] text-[#24503F] rounded-full">
                SaaS HRMS
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#66716A]">
            <a href="#product" className="hover:text-[#1B2420] transition-colors">Product</a>
            <a href="#intelligence" className="hover:text-[#1B2420] transition-colors flex items-center gap-1">
              Intelligence <span className="w-1.5 h-1.5 rounded-full bg-[#BE5238]" />
            </a>
            <a href="#features" className="hover:text-[#1B2420] transition-colors">Features</a>
            <a href="#workflow" className="hover:text-[#1B2420] transition-colors">How it works</a>
            <a href="#architecture" className="hover:text-[#1B2420] transition-colors">Security</a>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onNavigateLogin}
              className="px-4 py-2 text-sm font-bold text-[#1B2420] hover:text-[#24503F] transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <Button
              variant="primary"
              size="md"
              onClick={onNavigateSignup}
              className="font-bold shadow-sm"
            >
              Get Started <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#66716A] hover:text-[#1B2420]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-[#E4E1D3] px-4 pt-3 pb-6 space-y-3">
            <a
              href="#product"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#1B2420]"
            >
              Product
            </a>
            <a
              href="#intelligence"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#1B2420]"
            >
              Intelligence Layer
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#1B2420]"
            >
              Features
            </a>
            <a
              href="#workflow"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold text-[#1B2420]"
            >
              How it works
            </a>
            <div className="pt-3 border-t border-[#E4E1D3] flex flex-col gap-2">
              <Button variant="outline" size="md" onClick={onNavigateLogin}>
                Sign In
              </Button>
              <Button variant="primary" size="md" onClick={onNavigateSignup}>
                Get Started
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DFEAE3] text-[#24503F] text-xs font-bold uppercase tracking-wider mb-6 border border-[#24503F]/15 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-[#E7A93B]" />
            HR Operations, Intelligently Connected
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#1B2420] tracking-tight max-w-4xl mx-auto leading-tight sm:leading-none">
            Run HR. <br />
            <span className="text-[#24503F] bg-gradient-to-r from-[#24503F] to-[#3E8368] bg-clip-text text-transparent">
              See what matters.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#66716A] max-w-2xl mx-auto mt-6 leading-relaxed">
            DAYFLOW brings employee operations, attendance, leave, and payroll into one unified HR platform — then automatically surfaces the operational risks that require your immediate action.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button
              variant="primary"
              size="lg"
              onClick={onNavigateSignup}
              className="w-full sm:w-auto font-bold px-8 py-3.5 text-base shadow-lg"
            >
              Get Started Free <ArrowRight className="w-5 h-5 ml-1.5" />
            </Button>
            <a
              href="#intelligence"
              className="w-full sm:w-auto px-6 py-3.5 rounded-lg border border-[#E4E1D3] text-[#1B2420] bg-white hover:bg-[#FAFAF7] font-bold text-base transition-colors inline-flex items-center justify-center gap-2"
            >
              See How It Works <ChevronRight className="w-4 h-4 text-[#9AA39C]" />
            </a>
          </div>

          {/* Realistic Product Preview Banner */}
          <div className="mt-14 max-w-5xl mx-auto rounded-3xl p-2 sm:p-3 bg-gradient-to-b from-[#E4E1D3]/80 to-[#E4E1D3]/20 border border-[#E4E1D3] shadow-2xl">
            <div className="rounded-2xl bg-[#14261F] text-white p-6 sm:p-8 text-left border border-[#3E8368]/30 overflow-hidden relative">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#BE5238]" />
                  <span className="w-3 h-3 rounded-full bg-[#E7A93B]" />
                  <span className="w-3 h-3 rounded-full bg-[#3E8368]" />
                  <span className="text-xs font-mono text-white/50 ml-3">dayflow.internal/hr/command-center</span>
                </div>
                <span className="text-xs font-bold bg-[#BE5238]/30 text-[#FCA5A5] px-2.5 py-0.5 rounded-full border border-[#BE5238]/40">
                  CRITICAL INCIDENT DETECTED
                </span>
              </div>

              {/* Preview Content */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#9BE1C3]">
                    Cross-Domain Operational Decision Engine
                  </div>
                  <h3 className="text-2xl font-black text-white">
                    Engineering Team Capacity at Critical Risk (82/100)
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Engineering availability will drop to <strong>40%</strong> during Aug 25–27, compounded by <strong>3 repeated late attendance anomalies</strong> and <strong>1 pending +25% salary review</strong>.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-semibold text-white/90">
                      Team Availability: 40% (40 pts)
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-semibold text-white/90">
                      Attendance Pattern: 3 Anomalies (25 pts)
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white/10 text-xs font-semibold text-white/90">
                      Payroll Variance: +25% (20 pts)
                    </span>
                  </div>
                </div>

                <div className="md:col-span-4 bg-white/10 p-5 rounded-2xl border border-white/15 text-center space-y-3">
                  <div className="text-xs text-white/70 font-semibold uppercase">Operational Risk Gauge</div>
                  <div className="text-5xl font-black text-white font-mono">82<span className="text-xl text-white/40">/100</span></div>
                  <div className="text-xs text-[#FCA5A5] font-bold">CRITICAL CAPACITY RISK</div>
                  <button
                    onClick={onNavigateLogin}
                    className="w-full py-2 bg-[#BE5238] hover:bg-[#a6432b] text-white rounded-lg text-xs font-bold shadow-md cursor-pointer transition-colors"
                  >
                    Take Recommended Action →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT PROBLEM VS DAYFLOW SOLUTION */}
      <section id="product" className="py-20 bg-white border-y border-[#E4E1D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#24503F]">The Paradigm Shift</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#1B2420] mt-2">
              Why Traditional HRMS Fails High-Growth Teams
            </p>
            <p className="text-base text-[#66716A] mt-3">
              Standard tools only record passive databases. DAYFLOW is an active Operational Decision Engine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Traditional HRMS */}
            <div className="p-8 rounded-3xl bg-[#FAFAF7] border border-[#E4E1D3] space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F6E0D7] text-[#BE5238] flex items-center justify-center font-bold">
                  ✕
                </div>
                <h3 className="text-xl font-bold text-[#1B2420]">Traditional HR Systems of Record</h3>
              </div>
              <ul className="space-y-3.5 text-sm text-[#66716A]">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#BE5238] font-bold mt-0.5">•</span>
                  <span><strong>Siloed Modules:</strong> Attendance, leave, and payroll live in disconnected tables without any correlation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#BE5238] font-bold mt-0.5">•</span>
                  <span><strong>Passive Logging:</strong> HR must manually open dozens of screens to calculate whether a team can afford a leave.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#BE5238] font-bold mt-0.5">•</span>
                  <span><strong>Alert Overload:</strong> Floods inboxes with 20 disconnected notifications with zero prioritization or context.</span>
                </li>
              </ul>
            </div>

            {/* DAYFLOW Solution */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#14261F] to-[#1F3D30] text-white border border-[#3E8368]/40 space-y-5 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#24503F] text-[#9BE1C3] flex items-center justify-center font-bold">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-white">DAYFLOW Operational Intelligence</h3>
              </div>
              <ul className="space-y-3.5 text-sm text-white/90">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#9BE1C3] font-bold mt-0.5">•</span>
                  <span><strong>Cross-Domain Correlation:</strong> Intersects attendance anomalies, capacity ratios, and payroll variances in real time.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#9BE1C3] font-bold mt-0.5">•</span>
                  <span><strong>Deterministic Risk Scoring (0–100):</strong> Ranks operational risk from LOW to CRITICAL with complete point transparency.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#9BE1C3] font-bold mt-0.5">•</span>
                  <span><strong>Action-Oriented HR Command:</strong> Answers <em>"What happened? Why? Impact? What should HR do?"</em> with 1-click execution.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OPERATIONAL INTELLIGENCE DEMONSTRATION */}
      <section id="intelligence" className="py-20 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#BE5238] bg-[#F6E0D7] px-3 py-1 rounded-full border border-[#BE5238]/30">
              The DAYFLOW Differentiator
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1B2420] mt-3">
              How the Cross-Domain Engine Works
            </h2>
            <p className="text-base text-[#66716A] mt-3">
              Continuous synthesis of operational telemetry across Attendance, Leave, and Payroll microservices.
            </p>
          </div>

          {/* Engine Workflow Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center mb-12">
            <div className="p-5 rounded-2xl bg-white border border-[#E4E1D3] text-center shadow-xs">
              <div className="w-8 h-8 mx-auto rounded-lg bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center font-bold text-xs mb-2">
                1
              </div>
              <div className="text-xs font-bold text-[#1B2420]">DETECT</div>
              <p className="text-[11px] text-[#66716A] mt-1">Raw telemetry from Attendance, Leave, & Payroll.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E4E1D3] text-center shadow-xs">
              <div className="w-8 h-8 mx-auto rounded-lg bg-[#FEF3C7] text-[#D97706] flex items-center justify-center font-bold text-xs mb-2">
                2
              </div>
              <div className="text-xs font-bold text-[#1B2420]">CORRELATE</div>
              <p className="text-[11px] text-[#66716A] mt-1">Cross-domain department intersection.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E4E1D3] text-center shadow-xs">
              <div className="w-8 h-8 mx-auto rounded-lg bg-[#F6E0D7] text-[#BE5238] flex items-center justify-center font-bold text-xs mb-2">
                3
              </div>
              <div className="text-xs font-bold text-[#1B2420]">SCORE (0–100)</div>
              <p className="text-[11px] text-[#66716A] mt-1">Deterministic risk model calculation.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E4E1D3] text-center shadow-xs">
              <div className="w-8 h-8 mx-auto rounded-lg bg-[#DFEAE3] text-[#24503F] flex items-center justify-center font-bold text-xs mb-2">
                4
              </div>
              <div className="text-xs font-bold text-[#1B2420]">EXPLAIN</div>
              <p className="text-[11px] text-[#66716A] mt-1">Breakdown: What Happened & Why.</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#24503F] text-white border border-[#24503F] text-center shadow-md">
              <div className="w-8 h-8 mx-auto rounded-lg bg-white/20 text-[#9BE1C3] flex items-center justify-center font-bold text-xs mb-2">
                5
              </div>
              <div className="text-xs font-bold text-white">RECOMMEND</div>
              <p className="text-[11px] text-white/80 mt-1">1-click decisive HR action.</p>
            </div>
          </div>

          {/* Interactive Decision Matrix Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E4E1D3] shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#E4E1D3]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#BE5238]">
                  CRITICAL CASE STUDY
                </span>
                <h3 className="text-xl font-bold text-[#1B2420] mt-0.5">
                  Engineering Department Cascading Capacity Crisis
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#F6E0D7] text-[#BE5238] border border-[#BE5238]/30">
                Score: 82 / 100 — CRITICAL
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-6">
              <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3]">
                <div className="text-xs font-bold text-[#66716A] uppercase mb-1">What Happened?</div>
                <p className="text-xs font-semibold text-[#1B2420]">
                  Engineering availability will fall to 40% during the requested leave period.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3]">
                <div className="text-xs font-bold text-[#66716A] uppercase mb-1">Why?</div>
                <p className="text-xs font-semibold text-[#1B2420]">
                  5 team members unavailable + 3 repeated attendance anomalies + 1 pending +25% salary review.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3]">
                <div className="text-xs font-bold text-[#66716A] uppercase mb-1">Impact?</div>
                <p className="text-xs font-semibold text-[#1B2420]">
                  Critical team capacity risk, sprint bottleneck, and increased overload on remaining engineers.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#DFEAE3] border border-[#24503F]/20">
                <div className="text-xs font-bold text-[#24503F] uppercase mb-1">Recommended Action</div>
                <p className="text-xs font-bold text-[#143024]">
                  Review team coverage and pending leave before approving additional requests.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end">
              <Button variant="primary" size="md" onClick={onNavigateLogin}>
                Launch HR Command Center <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURE OVERVIEW: SYSTEM OF RECORD */}
      <section id="features" className="py-20 bg-white border-y border-[#E4E1D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#24503F]">Enterprise System of Record</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-[#1B2420] mt-2">
              Everything Your Workforce Needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Workforce & Employees */}
            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-[#E4E1D3] hover:border-[#24503F] transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#DFEAE3] text-[#24503F] flex items-center justify-center font-bold mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#1B2420]">Employee Directory</h3>
              <p className="text-xs text-[#66716A] mt-2 leading-relaxed">
                Centralized workforce profiles, role management, contact directory, and cross-service historical records.
              </p>
            </div>

            {/* Attendance */}
            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-[#E4E1D3] hover:border-[#24503F] transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center font-bold mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#1B2420]">Attendance Tracking</h3>
              <p className="text-xs text-[#66716A] mt-2 leading-relaxed">
                One-touch punch-in/out, automated working hours computation, and proactive anomaly pattern detection.
              </p>
            </div>

            {/* Leave */}
            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-[#E4E1D3] hover:border-[#24503F] transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center font-bold mb-4">
                <Calendar className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#1B2420]">Leave Management</h3>
              <p className="text-xs text-[#66716A] mt-2 leading-relaxed">
                Paid/Sick leave accruals, team availability impact simulations, and fast multi-tier approval workflows.
              </p>
            </div>

            {/* Payroll */}
            <div className="p-6 rounded-2xl bg-[#FAFAF7] border border-[#E4E1D3] hover:border-[#24503F] transition-all">
              <div className="w-10 h-10 rounded-xl bg-[#F6E0D7] text-[#BE5238] flex items-center justify-center font-bold mb-4">
                <DollarSign className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#1B2420]">Payroll & Variance Engine</h3>
              <p className="text-xs text-[#66716A] mt-2 leading-relaxed">
                Transparent salary breakdown, safe update review queue, and automated audits for changes exceeding 15%.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECURITY & MICROSERVICE ARCHITECTURE */}
      <section id="architecture" className="py-20 bg-[#14261F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9BE1C3]">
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
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <Lock className="w-6 h-6 text-[#9BE1C3]" />
              <h3 className="text-base font-bold text-white">Stateless JWT Security</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Role-based access control (RBAC) securely verified at both the API Gateway and every internal microservice.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <Server className="w-6 h-6 text-[#9BE1C3]" />
              <h3 className="text-base font-bold text-white">Fault Tolerant Resiliency</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Decoupled services prevent cascading failures. If one service is updating, the rest of DAYFLOW stays 100% online.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <Zap className="w-6 h-6 text-[#9BE1C3]" />
              <h3 className="text-base font-bold text-white">API Gateway Routing</h3>
              <p className="text-xs text-white/70 leading-relaxed">
                Unified edge routing via Zuul/Spring Cloud Gateway on port 8765 with automated health checks and discovery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="py-20 bg-gradient-to-r from-[#24503F] to-[#1B2420] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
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
              onClick={onNavigateSignup}
              className="font-bold px-8 py-3.5 shadow-lg"
            >
              Get Started Now <ArrowRight className="w-5 h-5 ml-1.5" />
            </Button>
            <button
              onClick={onNavigateLogin}
              className="px-6 py-3.5 rounded-lg border border-white/30 text-white hover:bg-white/10 font-bold transition-colors cursor-pointer"
            >
              Sign In to Existing Portal
            </button>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="py-12 bg-white border-t border-[#E4E1D3] text-xs text-[#66716A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#24503F] text-white flex items-center justify-center font-bold text-xs">
              D
            </div>
            <span className="font-bold text-[#1B2420] text-sm">DAYFLOW</span>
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
