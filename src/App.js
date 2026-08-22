import React, { useState, useMemo } from "react";
import {
  LayoutGrid, User, Clock, CalendarDays, Wallet, LogOut,
  Check, X, ChevronRight, ChevronDown, Search, Bell,
  Users, ClipboardList, Plus, Mail, Lock, Hash, Eye, EyeOff,
  ArrowRight, MoreHorizontal, Download, Sunrise, Sunset
} from "lucide-react";

/* ---------------------------------- DATA ---------------------------------- */

const EMPLOYEES = [
  { id: "DF-2201", name: "Ananya Rao", dept: "Engineering", role: "Employee", status: "Present", leaveBalance: 12, salary: 68000, checkIn: "09:04", checkOut: "18:12", email: "ananya.rao@dayflow.io" },
  { id: "DF-2202", name: "Karthik Iyer", dept: "Design", role: "Employee", status: "Present", leaveBalance: 8, salary: 61000, checkIn: "08:52", checkOut: "17:58", email: "karthik.iyer@dayflow.io" },
  { id: "DF-2203", name: "Meera Nair", dept: "Engineering", role: "Employee", status: "Half-day", leaveBalance: 5, salary: 72000, checkIn: "09:20", checkOut: "13:30", email: "meera.nair@dayflow.io" },
  { id: "DF-2204", name: "Rohan Verma", dept: "Sales", role: "Employee", status: "Leave", leaveBalance: 3, salary: 55000, checkIn: "-", checkOut: "-", email: "rohan.verma@dayflow.io" },
  { id: "DF-2205", name: "Priya Suresh", dept: "HR", role: "HR Officer", status: "Present", leaveBalance: 10, salary: 64000, checkIn: "08:47", checkOut: "18:05", email: "priya.suresh@dayflow.io" },
  { id: "DF-2206", name: "Vikram Das", dept: "Engineering", role: "Employee", status: "Absent", leaveBalance: 6, salary: 70000, checkIn: "-", checkOut: "-", email: "vikram.das@dayflow.io" },
];

const LEAVE_REQUESTS = [
  { id: 1, employee: "Rohan Verma", type: "Sick", from: "Aug 21", to: "Aug 22", remarks: "Fever, resting at home", status: "Pending" },
  { id: 2, employee: "Meera Nair", type: "Paid", from: "Aug 25", to: "Aug 26", remarks: "Family function", status: "Pending" },
  { id: 3, employee: "Karthik Iyer", type: "Unpaid", from: "Aug 14", to: "Aug 14", remarks: "Personal work", status: "Approved" },
  { id: 4, employee: "Vikram Das", type: "Sick", from: "Aug 10", to: "Aug 11", remarks: "Not feeling well", status: "Rejected" },
];

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEK_STATUS = ["Present", "Present", "Half-day", "Present", "Leave", "Weekend", "Weekend"];

const ACTIVITY = [
  { text: "Leave request approved for Aug 14", time: "2h ago" },
  { text: "Payroll slip for July generated", time: "1d ago" },
  { text: "Checked in at 09:04", time: "Today" },
];

/* ------------------------------- FONT / STYLE ------------------------------ */

function GlobalStyle() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

      .df-root {
        --bg: #FAFAF7;
        --surface: #FFFFFF;
        --surface-alt: #F2F0E7;
        --ink: #1B2420;
        --ink-soft: #66716A;
        --ink-faint: #9AA39C;
        --border: #E4E1D3;
        --primary: #24503F;
        --primary-ink: #143024;
        --primary-soft: #DFEAE3;
        --gold: #E7A93B;
        --indigo: #4C5FA8;
        --danger: #BE5238;
        --danger-soft: #F6E0D7;
        --success: #3E8368;
        --success-soft: #DEEEE4;
        --radius-lg: 18px;
        --radius-md: 12px;
        --radius-sm: 8px;
        --flow: linear-gradient(90deg, var(--gold) 0%, var(--primary) 52%, var(--indigo) 100%);
        font-family: 'Inter', sans-serif;
        color: var(--ink);
        background: var(--bg);
        width: 100%;
        min-height: 100vh;
        box-sizing: border-box;
      }
      .df-root *, .df-root *::before, .df-root *::after { box-sizing: border-box; }
      .df-serif { font-family: 'Fraunces', serif; }
      .df-mono { font-family: 'IBM Plex Mono', monospace; }

      .df-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
      .df-scrollbar::-webkit-scrollbar-thumb { background: var(--border); border-radius: 10px; }

      .df-btn {
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        border: none;
        cursor: pointer;
        border-radius: var(--radius-sm);
        transition: transform .12s ease, box-shadow .12s ease, background .15s ease;
      }
      .df-btn:active { transform: scale(0.97); }
      .df-btn:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
      .df-btn-primary { background: var(--primary); color: #F4F7F4; }
      .df-btn-primary:hover { background: var(--primary-ink); }
      .df-btn-ghost { background: transparent; color: var(--ink-soft); border: 1px solid var(--border); }
      .df-btn-ghost:hover { border-color: var(--primary); color: var(--primary); }

      .df-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
      }

      .df-input {
        width: 100%;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
        padding: 11px 12px 11px 38px;
        border-radius: var(--radius-sm);
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--ink);
      }
      .df-input:focus { outline: 2px solid var(--primary); outline-offset: 1px; border-color: var(--primary); }
      .df-input::placeholder { color: var(--ink-faint); }

      .df-nav-item {
        display: flex; align-items: center; gap: 11px;
        padding: 10px 14px;
        border-radius: var(--radius-sm);
        color: var(--ink-soft);
        cursor: pointer;
        font-size: 13.5px;
        font-weight: 500;
        transition: background .15s ease, color .15s ease;
      }
      .df-nav-item:hover { background: var(--surface-alt); color: var(--ink); }
      .df-nav-item.active { background: var(--primary-soft); color: var(--primary-ink); font-weight: 600; }

      .df-badge {
        display: inline-flex; align-items: center; gap: 5px;
        font-size: 11.5px; font-weight: 600;
        padding: 4px 10px; border-radius: 100px;
        letter-spacing: 0.01em;
      }
      .df-flow-track {
        position: relative;
        height: 10px;
        border-radius: 100px;
        background: var(--flow);
        opacity: 0.9;
      }
      .df-flow-pin {
        position: absolute; top: 50%;
        width: 16px; height: 16px;
        border-radius: 50%;
        background: var(--surface);
        border: 3px solid var(--primary);
        transform: translate(-50%, -50%);
        box-shadow: 0 1px 4px rgba(0,0,0,0.15);
      }
      .df-flow-now {
        position: absolute; top: -7px;
        width: 2px; height: 24px;
        background: var(--ink);
      }
      @keyframes df-fade-up {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .df-animate { animation: df-fade-up .35s ease both; }
      @media (prefers-reduced-motion: reduce) {
        .df-animate { animation: none; }
        .df-btn:active { transform: none; }
      }
      .df-table th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink-faint); font-weight: 600; padding: 0 14px 10px; }
      .df-table td { padding: 14px; font-size: 13.5px; border-top: 1px solid var(--border); }
      .df-row-hover:hover { background: var(--surface-alt); }
    `}</style>
  );
}

/* ------------------------------- SUB-COMPONENTS ----------------------------- */

function StatusBadge({ status }) {
  const map = {
    Present: { bg: "var(--success-soft)", fg: "var(--success)" },
    "Half-day": { bg: "var(--surface-alt)", fg: "var(--gold)" },
    Leave: { bg: "var(--primary-soft)", fg: "var(--primary)" },
    Absent: { bg: "var(--danger-soft)", fg: "var(--danger)" },
    Pending: { bg: "var(--surface-alt)", fg: "var(--ink-soft)" },
    Approved: { bg: "var(--success-soft)", fg: "var(--success)" },
    Rejected: { bg: "var(--danger-soft)", fg: "var(--danger)" },
    Weekend: { bg: "var(--surface-alt)", fg: "var(--ink-faint)" },
  };
  const c = map[status] || map.Pending;
  return (
    <span className="df-badge" style={{ background: c.bg, color: c.fg }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: c.fg }} />
      {status}
    </span>
  );
}

// The signature "day flow" element: a gradient timeline of the workday
function FlowBar({ checkIn, checkOut, compact }) {
  const toPct = (t) => {
    if (!t || t === "-") return null;
    const [h, m] = t.split(":").map(Number);
    const mins = h * 60 + m;
    const start = 8 * 60, end = 19 * 60;
    return Math.min(100, Math.max(0, ((mins - start) / (end - start)) * 100));
  };
  const inPct = toPct(checkIn);
  const outPct = toPct(checkOut);
  const now = new Date();
  const nowPct = toPct(`${now.getHours()}:${now.getMinutes()}`);

  return (
    <div style={{ width: "100%" }}>
      {!compact && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 11, color: "var(--ink-faint)" }} className="df-mono">
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Sunrise size={12} /> 8:00</span>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}>19:00 <Sunset size={12} /></span>
        </div>
      )}
      <div className="df-flow-track">
        {nowPct !== null && <div className="df-flow-now" style={{ left: `${nowPct}%` }} />}
        {inPct !== null && <div className="df-flow-pin" style={{ left: `${inPct}%` }} title={`In ${checkIn}`} />}
        {outPct !== null && <div className="df-flow-pin" style={{ left: `${outPct}%`, borderColor: "var(--indigo)" }} title={`Out ${checkOut}`} />}
      </div>
      {!compact && (
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }} className="df-mono">
          <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>In &nbsp;<b style={{ color: "var(--ink)" }}>{checkIn}</b></span>
          <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>Out &nbsp;<b style={{ color: "var(--ink)" }}>{checkOut}</b></span>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="df-card df-animate" style={{ padding: "18px 20px", flex: 1, minWidth: 150 }}>
      <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 8, fontWeight: 500 }}>{label}</div>
      <div className="df-serif" style={{ fontSize: 30, fontWeight: 600, color: accent || "var(--ink)" }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: "var(--ink-faint)", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function QuickCard({ icon: Icon, label, desc, onClick }) {
  return (
    <button onClick={onClick} className="df-card df-animate" style={{
      padding: 18, textAlign: "left", cursor: "pointer", display: "flex", flexDirection: "column",
      gap: 10, border: "1px solid var(--border)", transition: "border-color .15s ease, transform .15s ease"
    }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--primary)"}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
    >
      <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={18} color="var(--primary)" />
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
        <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 2 }}>{desc}</div>
      </div>
    </button>
  );
}

function Avatar({ name, size = 34 }) {
  const initials = name.split(" ").map(n => n[0]).slice(0, 2).join("");
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: "var(--primary-soft)",
      color: "var(--primary-ink)", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.38, fontWeight: 700, flexShrink: 0
    }} className="df-serif">
      {initials}
    </div>
  );
}

/* ---------------------------------- LOGIN ---------------------------------- */

function LoginPage({ onLogin }) {
  const [mode, setMode] = useState("signin");
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState("Employee");

  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%" }}>
      <div style={{
        flex: "0 0 42%", background: "var(--primary)", color: "#EFF5F1",
        padding: "56px 48px", display: "flex", flexDirection: "column", justifyContent: "space-between",
        position: "relative", overflow: "hidden", minWidth: 320
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.5,
          background: "radial-gradient(circle at 15% 15%, rgba(231,169,59,0.25), transparent 40%), radial-gradient(circle at 85% 85%, rgba(76,95,168,0.35), transparent 45%)"
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="df-serif" style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.01em" }}>Dayflow</div>
        </div>
        <div style={{ position: "relative", zIndex: 1 }}>
          <div className="df-serif" style={{ fontSize: 40, lineHeight: 1.15, fontWeight: 500, maxWidth: 380 }}>
            Every workday,<br /><em style={{ fontStyle: "italic", fontWeight: 500 }}>perfectly aligned.</em>
          </div>
          <p style={{ marginTop: 18, color: "rgba(239,245,241,0.75)", fontSize: 14.5, maxWidth: 340, lineHeight: 1.6 }}>
            Attendance, leave, and payroll — tracked in one clear line from sunrise to sign-off.
          </p>
          <div style={{ marginTop: 32, maxWidth: 340 }}>
            <FlowBar checkIn="09:04" checkOut="18:12" compact />
          </div>
        </div>
        <div style={{ position: "relative", zIndex: 1, fontSize: 12, color: "rgba(239,245,241,0.55)" }}>
          HR Management System · v1.0
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
        <div style={{ width: "100%", maxWidth: 380 }} className="df-animate">
          <div style={{ display: "flex", gap: 6, background: "var(--surface-alt)", padding: 4, borderRadius: 10, marginBottom: 32, width: "fit-content" }}>
            {["signin", "signup"].map(m => (
              <button key={m} onClick={() => setMode(m)} className="df-btn" style={{
                padding: "8px 18px", borderRadius: 8, fontSize: 13,
                background: mode === m ? "var(--surface)" : "transparent",
                color: mode === m ? "var(--ink)" : "var(--ink-soft)",
                boxShadow: mode === m ? "0 1px 3px rgba(0,0,0,0.08)" : "none"
              }}>
                {m === "signin" ? "Sign in" : "Sign up"}
              </button>
            ))}
          </div>

          <h1 className="df-serif" style={{ fontSize: 26, fontWeight: 600, marginBottom: 6 }}>
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginBottom: 28 }}>
            {mode === "signin" ? "Sign in to view your day at a glance." : "Set up access for the HR management system."}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "signup" && (
              <div style={{ position: "relative" }}>
                <Hash size={15} style={{ position: "absolute", left: 12, top: 13, color: "var(--ink-faint)" }} />
                <input className="df-input" placeholder="Employee ID" />
              </div>
            )}
            <div style={{ position: "relative" }}>
              <Mail size={15} style={{ position: "absolute", left: 12, top: 13, color: "var(--ink-faint)" }} />
              <input className="df-input" placeholder="Work email" type="email" />
            </div>
            <div style={{ position: "relative" }}>
              <Lock size={15} style={{ position: "absolute", left: 12, top: 13, color: "var(--ink-faint)" }} />
              <input className="df-input" placeholder="Password" type={showPw ? "text" : "password"} style={{ paddingRight: 38 }} />
              <button onClick={() => setShowPw(!showPw)} style={{ position: "absolute", right: 10, top: 10, background: "none", border: "none", cursor: "pointer", color: "var(--ink-faint)" }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {mode === "signup" && (
              <div style={{ display: "flex", gap: 8 }}>
                {["Employee", "HR"].map(r => (
                  <button key={r} onClick={() => setRole(r)} className="df-btn" style={{
                    flex: 1, padding: "10px", borderRadius: 8, fontSize: 13,
                    border: `1px solid ${role === r ? "var(--primary)" : "var(--border)"}`,
                    background: role === r ? "var(--primary-soft)" : "transparent",
                    color: role === r ? "var(--primary-ink)" : "var(--ink-soft)"
                  }}>{r}</button>
                ))}
              </div>
            )}

            {mode === "signin" && (
              <div style={{ textAlign: "right", fontSize: 12.5 }}>
                <a href="#" style={{ color: "var(--primary)", textDecoration: "none" }} onClick={(e) => e.preventDefault()}>Forgot password?</a>
              </div>
            )}

            <button
              className="df-btn df-btn-primary"
              style={{ padding: "12px", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 6 }}
              onClick={() => onLogin(mode === "signup" && role === "HR" ? "Admin" : "Employee")}
            >
              {mode === "signin" ? "Sign in" : "Create account"} <ArrowRight size={15} />
            </button>
          </div>

          <p style={{ fontSize: 11.5, color: "var(--ink-faint)", marginTop: 20, textAlign: "center" }}>
            Demo build — any credentials will sign you in.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- DASHBOARDS -------------------------------- */

function EmployeeDashboard({ user, setView }) {
  return (
    <div className="df-animate">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 className="df-serif" style={{ fontSize: 26, fontWeight: 600 }}>Good to see you, {user.name.split(" ")[0]}.</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginTop: 4 }}>Thursday, August 21 · Day 236 of the year</p>
        </div>
        <StatusBadge status={user.status} />
      </div>

      <div className="df-card" style={{ padding: 22, marginBottom: 22 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Today's flow</span>
          <span className="df-mono" style={{ fontSize: 12, color: "var(--ink-soft)" }}>8h 34m logged</span>
        </div>
        <FlowBar checkIn={user.checkIn} checkOut={user.checkOut} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        <QuickCard icon={User} label="Profile" desc="View & edit your details" onClick={() => setView("profile")} />
        <QuickCard icon={Clock} label="Attendance" desc="Daily & weekly view" onClick={() => setView("attendance")} />
        <QuickCard icon={CalendarDays} label="Leave requests" desc={`${user.leaveBalance} days remaining`} onClick={() => setView("leave")} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 16 }}>
        <div className="df-card" style={{ padding: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>This week</div>
          <div style={{ display: "flex", gap: 8 }}>
            {WEEK.map((d, i) => (
              <div key={d} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "var(--ink-faint)", marginBottom: 8 }}>{d}</div>
                <div style={{
                  height: 46, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                  background: WEEK_STATUS[i] === "Present" ? "var(--success-soft)" : WEEK_STATUS[i] === "Leave" ? "var(--primary-soft)" : WEEK_STATUS[i] === "Half-day" ? "#FBF0DC" : "var(--surface-alt)"
                }}>
                  <span style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: WEEK_STATUS[i] === "Present" ? "var(--success)" : WEEK_STATUS[i] === "Leave" ? "var(--primary)" : WEEK_STATUS[i] === "Half-day" ? "var(--gold)" : "var(--ink-faint)"
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="df-card" style={{ padding: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Recent activity</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {ACTIVITY.map((a, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}>
                <span style={{ color: "var(--ink)" }}>{a.text}</span>
                <span className="df-mono" style={{ color: "var(--ink-faint)", flexShrink: 0, marginLeft: 10 }}>{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminDashboard({ setView }) {
  const present = EMPLOYEES.filter(e => e.status === "Present").length;
  const pending = LEAVE_REQUESTS.filter(l => l.status === "Pending").length;

  return (
    <div className="df-animate">
      <div style={{ marginBottom: 24 }}>
        <h1 className="df-serif" style={{ fontSize: 26, fontWeight: 600 }}>Team overview</h1>
        <p style={{ color: "var(--ink-soft)", fontSize: 13.5, marginTop: 4 }}>Thursday, August 21 · {EMPLOYEES.length} employees</p>
      </div>

      <div style={{ display: "flex", gap: 14, marginBottom: 24, flexWrap: "wrap" }}>
        <StatCard label="Present today" value={`${present}/${EMPLOYEES.length}`} sub="Across all departments" accent="var(--success)" />
        <StatCard label="Pending approvals" value={pending} sub="Leave requests awaiting review" accent="var(--gold)" />
        <StatCard label="On leave" value={EMPLOYEES.filter(e => e.status === "Leave").length} sub="Today" accent="var(--primary)" />
        <StatCard label="Avg. check-in" value="09:01" sub="Team average, this week" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
        <div className="df-card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>Employee attendance</span>
            <button className="df-btn df-btn-ghost" style={{ padding: "5px 10px", fontSize: 12 }} onClick={() => setView("attendance")}>View all <ChevronRight size={12} style={{ verticalAlign: -2 }} /></button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {EMPLOYEES.map(e => (
              <div key={e.id} className="df-row-hover" style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 6px", borderRadius: 8 }}>
                <Avatar name={e.name} size={30} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{e.name}</div>
                  <div style={{ fontSize: 11.5, color: "var(--ink-faint)" }}>{e.dept}</div>
                </div>
                <div style={{ width: 110 }}><FlowBar checkIn={e.checkIn} checkOut={e.checkOut} compact /></div>
                <StatusBadge status={e.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="df-card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>Leave approvals</span>
            <button className="df-btn df-btn-ghost" style={{ padding: "5px 10px", fontSize: 12 }} onClick={() => setView("leave")}>Manage <ChevronRight size={12} style={{ verticalAlign: -2 }} /></button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {LEAVE_REQUESTS.filter(l => l.status === "Pending").map(l => (
              <div key={l.id} style={{ border: "1px solid var(--border)", borderRadius: 10, padding: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{l.employee}</span>
                  <span style={{ fontSize: 11.5, color: "var(--ink-faint)" }}>{l.type}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 10 }}>{l.from} – {l.to}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="df-btn" style={{ flex: 1, padding: "6px", fontSize: 12, background: "var(--success-soft)", color: "var(--success)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}><Check size={13} /> Approve</button>
                  <button className="df-btn" style={{ flex: 1, padding: "6px", fontSize: 12, background: "var(--danger-soft)", color: "var(--danger)", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}><X size={13} /> Reject</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- ATTENDANCE -------------------------------- */

function AttendancePage({ role, user }) {
  const [tab, setTab] = useState("weekly");
  const rows = role === "Admin" ? EMPLOYEES : EMPLOYEES.filter(e => e.name === user.name);

  return (
    <div className="df-animate">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 className="df-serif" style={{ fontSize: 24, fontWeight: 600 }}>Attendance</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13, marginTop: 4 }}>{role === "Admin" ? "All employees" : "Your daily and weekly record"}</p>
        </div>
        <div style={{ display: "flex", gap: 6, background: "var(--surface-alt)", padding: 4, borderRadius: 9 }}>
          {["daily", "weekly"].map(t => (
            <button key={t} onClick={() => setTab(t)} className="df-btn" style={{
              padding: "7px 16px", borderRadius: 7, fontSize: 12.5, textTransform: "capitalize",
              background: tab === t ? "var(--surface)" : "transparent",
              color: tab === t ? "var(--ink)" : "var(--ink-soft)",
              boxShadow: tab === t ? "0 1px 3px rgba(0,0,0,0.08)" : "none"
            }}>{t}</button>
          ))}
        </div>
      </div>

      {role !== "Admin" && (
        <div className="df-card" style={{ padding: 20, marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Today, Aug 21</div>
            <FlowBar checkIn={user.checkIn} checkOut={user.checkOut} />
          </div>
          <button className="df-btn df-btn-primary" style={{ padding: "11px 20px", fontSize: 13.5 }}>Check out</button>
        </div>
      )}

      {tab === "weekly" ? (
        <div className="df-card df-scrollbar" style={{ padding: 20, overflowX: "auto" }}>
          <table className="df-table" style={{ width: "100%", borderCollapse: "collapse", minWidth: 560 }}>
            <thead><tr>
              <th>Employee</th>
              {WEEK.map(d => <th key={d} style={{ textAlign: "center" }}>{d}</th>)}
            </tr></thead>
            <tbody>
              {rows.map(e => (
                <tr key={e.id} className="df-row-hover">
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar name={e.name} size={28} />
                      <span style={{ fontWeight: 500 }}>{e.name}</span>
                    </div>
                  </td>
                  {WEEK_STATUS.map((s, i) => (
                    <td key={i} style={{ textAlign: "center" }}>
                      <span style={{
                        display: "inline-block", width: 9, height: 9, borderRadius: "50%",
                        background: s === "Present" ? "var(--success)" : s === "Leave" ? "var(--primary)" : s === "Half-day" ? "var(--gold)" : "var(--border)"
                      }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="df-card" style={{ padding: 20 }}>
          <table className="df-table" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr><th>Employee</th><th>Check-in</th><th>Check-out</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map(e => (
                <tr key={e.id} className="df-row-hover">
                  <td><div style={{ display: "flex", alignItems: "center", gap: 10 }}><Avatar name={e.name} size={28} /><span style={{ fontWeight: 500 }}>{e.name}</span></div></td>
                  <td className="df-mono">{e.checkIn}</td>
                  <td className="df-mono">{e.checkOut}</td>
                  <td><StatusBadge status={e.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- LEAVE ----------------------------------- */

function LeavePage({ role, user }) {
  const [type, setType] = useState("Paid");
  const [remarks, setRemarks] = useState("");
  const rows = role === "Admin" ? LEAVE_REQUESTS : LEAVE_REQUESTS.filter(l => l.employee === user.name);

  return (
    <div className="df-animate">
      <div style={{ marginBottom: 20 }}>
        <h1 className="df-serif" style={{ fontSize: 24, fontWeight: 600 }}>Leave & time-off</h1>
        <p style={{ color: "var(--ink-soft)", fontSize: 13, marginTop: 4 }}>{role === "Admin" ? "Review and manage requests" : `${user.leaveBalance} days remaining this year`}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: role === "Admin" ? "1fr" : "0.9fr 1.3fr", gap: 18 }}>
        {role !== "Admin" && (
          <div className="df-card" style={{ padding: 20 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Apply for leave</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 6 }}>Leave type</div>
                <div style={{ display: "flex", gap: 6 }}>
                  {["Paid", "Sick", "Unpaid"].map(t => (
                    <button key={t} onClick={() => setType(t)} className="df-btn" style={{
                      flex: 1, padding: "8px", borderRadius: 7, fontSize: 12,
                      border: `1px solid ${type === t ? "var(--primary)" : "var(--border)"}`,
                      background: type === t ? "var(--primary-soft)" : "transparent",
                      color: type === t ? "var(--primary-ink)" : "var(--ink-soft)"
                    }}>{t}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 6 }}>From</div>
                  <input type="date" className="df-input" style={{ paddingLeft: 12 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 6 }}>To</div>
                  <input type="date" className="df-input" style={{ paddingLeft: 12 }} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 6 }}>Remarks</div>
                <textarea value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="Add a short note for your manager" rows={3}
                  className="df-input" style={{ paddingLeft: 12, resize: "none", fontFamily: "inherit" }} />
              </div>
              <button className="df-btn df-btn-primary" style={{ padding: "11px", fontSize: 13.5, marginTop: 4 }}>Submit request</button>
            </div>
          </div>
        )}

        <div className="df-card" style={{ padding: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>{role === "Admin" ? "All requests" : "Your requests"}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {rows.map(l => (
              <div key={l.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 14px", border: "1px solid var(--border)", borderRadius: 10 }}>
                {role === "Admin" && <Avatar name={l.employee} size={30} />}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{role === "Admin" ? l.employee : l.type + " leave"}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 2 }}>{l.from} – {l.to} {role === "Admin" && `· ${l.type}`}</div>
                  {l.remarks && <div style={{ fontSize: 11.5, color: "var(--ink-faint)", marginTop: 3 }}>"{l.remarks}"</div>}
                </div>
                {role === "Admin" && l.status === "Pending" ? (
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="df-btn" style={{ padding: "6px 10px", fontSize: 11.5, background: "var(--success-soft)", color: "var(--success)" }}>Approve</button>
                    <button className="df-btn" style={{ padding: "6px 10px", fontSize: 11.5, background: "var(--danger-soft)", color: "var(--danger)" }}>Reject</button>
                  </div>
                ) : (
                  <StatusBadge status={l.status} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- PAYROLL ----------------------------------- */

function PayrollPage({ role, user }) {
  if (role !== "Admin") {
    const e = user;
    const basic = Math.round(e.salary * 0.5);
    const hra = Math.round(e.salary * 0.2);
    const allowance = e.salary - basic - hra;
    return (
      <div className="df-animate">
        <div style={{ marginBottom: 20 }}>
          <h1 className="df-serif" style={{ fontSize: 24, fontWeight: 600 }}>Payroll</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13, marginTop: 4 }}>Read-only · August 2026</p>
        </div>
        <div className="df-card" style={{ padding: 24, maxWidth: 480 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>Monthly salary</div>
              <div className="df-serif" style={{ fontSize: 32, fontWeight: 600, marginTop: 2 }}>₹{e.salary.toLocaleString("en-IN")}</div>
            </div>
            <button className="df-btn df-btn-ghost" style={{ padding: "8px 12px", fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}><Download size={13} /> Slip</button>
          </div>
          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            {[["Basic pay", basic], ["House rent allowance", hra], ["Other allowances", allowance]].map(([label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
                <span style={{ color: "var(--ink-soft)" }}>{label}</span>
                <span className="df-mono" style={{ fontWeight: 500 }}>₹{val.toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="df-animate">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 className="df-serif" style={{ fontSize: 24, fontWeight: 600 }}>Payroll control</h1>
          <p style={{ color: "var(--ink-soft)", fontSize: 13, marginTop: 4 }}>{EMPLOYEES.length} employees · August 2026</p>
        </div>
        <button className="df-btn df-btn-ghost" style={{ padding: "9px 14px", fontSize: 12.5, display: "flex", alignItems: "center", gap: 6 }}><Download size={14} /> Export report</button>
      </div>
      <div className="df-card" style={{ padding: 20, overflowX: "auto" }}>
        <table className="df-table" style={{ width: "100%", borderCollapse: "collapse", minWidth: 520 }}>
          <thead><tr><th>Employee</th><th>Department</th><th>Monthly salary</th><th></th></tr></thead>
          <tbody>
            {EMPLOYEES.map(e => (
              <tr key={e.id} className="df-row-hover">
                <td><div style={{ display: "flex", alignItems: "center", gap: 10 }}><Avatar name={e.name} size={28} /><span style={{ fontWeight: 500 }}>{e.name}</span></div></td>
                <td style={{ color: "var(--ink-soft)" }}>{e.dept}</td>
                <td className="df-mono">₹{e.salary.toLocaleString("en-IN")}</td>
                <td style={{ textAlign: "right" }}><button className="df-btn df-btn-ghost" style={{ padding: "5px 10px", fontSize: 11.5 }}>Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* --------------------------------- PROFILE ----------------------------------- */

function ProfilePage({ user }) {
  return (
    <div className="df-animate">
      <h1 className="df-serif" style={{ fontSize: 24, fontWeight: 600, marginBottom: 20 }}>Profile</h1>
      <div className="df-card" style={{ padding: 24, maxWidth: 520 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <Avatar name={user.name} size={58} />
          <div>
            <div className="df-serif" style={{ fontSize: 19, fontWeight: 600 }}>{user.name}</div>
            <div style={{ fontSize: 12.5, color: "var(--ink-soft)" }}>{user.role} · {user.dept}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, borderTop: "1px solid var(--border)", paddingTop: 18 }}>
          {[["Employee ID", user.id], ["Email", user.email], ["Department", user.dept], ["Status", user.status]].map(([l, v]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}>
              <span style={{ color: "var(--ink-soft)" }}>{l}</span>
              <span style={{ fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------- SHELL ------------------------------------ */

const EMP_NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { key: "profile", label: "Profile", icon: User },
  { key: "attendance", label: "Attendance", icon: Clock },
  { key: "leave", label: "Leave", icon: CalendarDays },
  { key: "payroll", label: "Payroll", icon: Wallet },
];
const ADMIN_NAV = [
  { key: "dashboard", label: "Overview", icon: LayoutGrid },
  { key: "attendance", label: "Attendance", icon: Clock },
  { key: "leave", label: "Approvals", icon: ClipboardList },
  { key: "payroll", label: "Payroll", icon: Wallet },
];

export default function DayflowApp() {
  const [authed, setAuthed] = useState(false);
  const [role, setRole] = useState("Employee");
  const [view, setView] = useState("dashboard");

  const user = useMemo(() => role === "Admin" ? EMPLOYEES.find(e => e.name === "Priya Suresh") : EMPLOYEES[0], [role]);
  const nav = role === "Admin" ? ADMIN_NAV : EMP_NAV;

  if (!authed) {
    return (
      <div className="df-root">
        <GlobalStyle />
        <LoginPage onLogin={(r) => { setRole(r); setAuthed(true); setView("dashboard"); }} />
      </div>
    );
  }

  return (
    <div className="df-root" style={{ display: "flex" }}>
      <GlobalStyle />

      <div style={{ width: 220, flexShrink: 0, borderRight: "1px solid var(--border)", padding: "20px 14px", display: "flex", flexDirection: "column", background: "var(--surface)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px 22px" }}>
          <div style={{ width: 26, height: 26, borderRadius: 8, background: "var(--flow)" }} />
          <span className="df-serif" style={{ fontSize: 17, fontWeight: 600 }}>Dayflow</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
          {nav.map(n => (
            <div key={n.key} className={`df-nav-item ${view === n.key ? "active" : ""}`} onClick={() => setView(n.key)}>
              <n.icon size={16} /> {n.label}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14, marginTop: 10 }}>
          <div style={{ fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--ink-faint)", padding: "0 10px 8px" }}>Demo · view as</div>
          <div style={{ display: "flex", gap: 6, padding: "0 10px" }}>
            {["Employee", "Admin"].map(r => (
              <button key={r} onClick={() => { setRole(r); setView("dashboard"); }} className="df-btn" style={{
                flex: 1, padding: "7px", borderRadius: 7, fontSize: 11.5,
                border: `1px solid ${role === r ? "var(--primary)" : "var(--border)"}`,
                background: role === r ? "var(--primary-soft)" : "transparent",
                color: role === r ? "var(--primary-ink)" : "var(--ink-soft)"
              }}>{r}</button>
            ))}
          </div>
          <div className="df-nav-item" style={{ marginTop: 10 }} onClick={() => setAuthed(false)}>
            <LogOut size={16} /> Log out
          </div>
        </div>
      </div>

      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 28px", borderBottom: "1px solid var(--border)", background: "var(--surface)" }}>
          <div style={{ position: "relative", width: 280 }}>
            <Search size={14} style={{ position: "absolute", left: 11, top: 10, color: "var(--ink-faint)" }} />
            <input placeholder="Search employees, requests…" className="df-input" style={{ padding: "8px 12px 8px 34px", fontSize: 12.5 }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <Bell size={17} color="var(--ink-soft)" style={{ cursor: "pointer" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer" }}>
              <Avatar name={user.name} size={30} />
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.2 }}>{user.name}</div>
                <div style={{ fontSize: 10.5, color: "var(--ink-faint)" }}>{role === "Admin" ? "HR Officer" : "Employee"}</div>
              </div>
              <ChevronDown size={13} color="var(--ink-faint)" />
            </div>
          </div>
        </div>

        <div className="df-scrollbar" style={{ flex: 1, overflowY: "auto", padding: "26px 28px 60px" }}>
          {view === "dashboard" && (role === "Admin" ? <AdminDashboard setView={setView} /> : <EmployeeDashboard user={user} setView={setView} />)}
          {view === "profile" && <ProfilePage user={user} />}
          {view === "attendance" && <AttendancePage role={role} user={user} />}
          {view === "leave" && <LeavePage role={role} user={user} />}
          {view === "payroll" && <PayrollPage role={role} user={user} />}
        </div>
      </div>
    </div>
  );
}