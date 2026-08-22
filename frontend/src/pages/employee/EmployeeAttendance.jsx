import React, { useState, useEffect } from "react";
import { Clock, Calendar, RefreshCw, CheckCircle2, AlertTriangle } from "lucide-react";
import { attendanceApi } from "../../services/attendanceApi";
import { HeroAttendanceCard } from "../../components/cards/HeroAttendanceCard";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

export function EmployeeAttendance() {
  const [history, setHistory] = useState([]);
  const [weekly, setWeekly] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const [histData, weekData] = await Promise.allSettled([
        attendanceApi.getMyHistory(),
        attendanceApi.getMyWeeklyAttendance(),
      ]);

      if (histData.status === "fulfilled" && histData.value) setHistory(histData.value);
      if (weekData.status === "fulfilled" && weekData.value) setWeekly(weekData.value);
    } catch (err) {
      console.error("Attendance load error", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#1B2420]">Attendance & Time Tracking</h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Log your daily check-in punches and view working hours history.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadData}
          loading={loading}
          className="text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
        </Button>
      </div>

      {/* Hero Punch Card */}
      <HeroAttendanceCard />

      {/* Weekly Attendance Summary Bar */}
      {weekly?.records && (
        <div className="p-6 rounded-2xl bg-white border border-[#E4E1D3] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B2420]">
              Weekly Punch Timeline
            </h2>
            <span className="text-xs text-[#66716A]">Current Week</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center">
            {weekly.records.map((day, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-xl border text-xs ${
                  day.status === "PRESENT"
                    ? "bg-[#DFEAE3]/40 border-[#3E8368]/30"
                    : day.status === "LATE"
                    ? "bg-[#FEF3C7]/40 border-[#D97706]/30"
                    : "bg-[#FAFAF7] border-[#E4E1D3]"
                }`}
              >
                <span className="text-[11px] font-bold text-[#66716A] block">{day.day}</span>
                <span className="text-sm font-bold text-[#1B2420] mt-1 block">
                  {day.hours > 0 ? `${day.hours}h` : "—"}
                </span>
                <span className="text-[9px] font-bold text-[#3E8368] block mt-0.5">
                  {day.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attendance History Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#E4E1D3] flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B2420]">
            Attendance History Log
          </h2>
          <span className="text-xs text-[#66716A]">{history.length} Logs</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Check-In</th>
                <th className="px-6 py-3">Check-Out</th>
                <th className="px-6 py-3">Working Hours</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60">
              {history.map((h) => (
                <tr key={h.id || h.date} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-[#1B2420]">{h.date}</td>
                  <td className="px-6 py-4 font-mono font-semibold text-[#1B2420]">{h.checkInTime || "—"}</td>
                  <td className="px-6 py-4 font-mono text-[#66716A]">{h.checkOutTime || "—"}</td>
                  <td className="px-6 py-4 font-mono font-bold text-[#24503F]">
                    {h.workingHours ? `${h.workingHours} hrs` : "—"}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={h.status}>{h.status}</Badge>
                  </td>
                  <td className="px-6 py-4 text-[#66716A]">{h.notes || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
