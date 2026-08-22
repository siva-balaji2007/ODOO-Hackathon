import React, { useState, useEffect } from "react";
import { Clock, AlertTriangle, CheckCircle2, UserX, RefreshCw, Filter, Calendar } from "lucide-react";
import { attendanceApi } from "../../services/attendanceApi";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useNotification } from "../../context/NotificationContext";

export function HrAttendance() {
  const { addToast } = useNotification();
  const [teamAttendance, setTeamAttendance] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const [teamData, anomalyData] = await Promise.allSettled([
        attendanceApi.getTeamAttendance({ department: deptFilter, status: statusFilter }),
        attendanceApi.getAnomalies(),
      ]);

      if (teamData.status === "fulfilled" && teamData.value) {
        setTeamAttendance(teamData.value);
      }
      if (anomalyData.status === "fulfilled" && anomalyData.value) {
        setAnomalies(anomalyData.value);
      }
    } catch (err) {
      console.error("Error loading attendance data", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [deptFilter, statusFilter]);

  const handleResolveAnomaly = (anomalyId) => {
    setAnomalies((prev) => prev.filter((a) => a.id !== anomalyId));
    addToast("Attendance anomaly marked reviewed.", "success");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#1B2420]">Workforce Attendance Monitoring</h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Real-time check-in telemetry, daily working hours, and automated anomaly pattern flags.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadData}
          loading={loading}
          className="text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh Attendance
        </Button>
      </div>

      {/* ATTENDANCE ANOMALIES & REPEATED PATTERNS SECTION */}
      {anomalies.length > 0 && (
        <div className="p-6 rounded-3xl bg-white border border-[#BE5238]/30 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#F6E0D7] text-[#BE5238]">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#1B2420]">
                  Flagged Attendance Pattern Anomalies ({anomalies.length})
                </h2>
                <p className="text-[11px] text-[#66716A]">
                  Autonomous engine flags repeat late check-ins and missing punch-outs.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F6E0D7] text-[#BE5238] border border-[#BE5238]/40">
              ACTION REQUIRED
            </span>
          </div>

          <div className="divide-y divide-[#E4E1D3]/60 border border-[#E4E1D3] rounded-2xl overflow-hidden text-xs">
            {anomalies.map((anom) => (
              <div
                key={anom.id || anom.numericId}
                className="p-4 bg-[#FAFAF7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F6E0D7]/20 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1B2420]">{anom.employeeName || anom.employeeId}</span>
                    <span className="text-[10px] text-[#66716A] font-mono bg-white px-1.5 py-0.5 rounded border border-[#E4E1D3]">
                      {anom.department || "Engineering"}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-[#FEF3C7] text-[#D97706]">
                      {anom.type?.replace(/_/g, " ") || "ANOMALY"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#BE5238] font-medium mt-1">
                    {anom.reason}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleResolveAnomaly(anom.id)}
                    className="text-xs"
                  >
                    Acknowledge Pattern
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="text-xs font-bold text-[#1B2420] uppercase tracking-wider">
          Today's Workforce Punch Records
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-[#66716A]" />
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E4E1D3] rounded-xl text-[#1B2420]"
          >
            <option value="All">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Sales">Sales</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E4E1D3] rounded-xl text-[#1B2420]"
          >
            <option value="All">All Statuses</option>
            <option value="PRESENT">Present</option>
            <option value="LATE">Late</option>
            <option value="EARLY_LEAVE">Early Leave</option>
            <option value="ON_LEAVE">On Leave</option>
          </select>
        </div>
      </div>

      {/* Today's Attendance Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Employee</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Check In</th>
                <th className="px-6 py-3">Check Out</th>
                <th className="px-6 py-3">Working Hours</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60">
              {teamAttendance.map((rec) => (
                <tr key={rec.id || rec.employeeId} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="px-6 py-4 font-bold text-[#1B2420]">
                    <div>{rec.employeeName || rec.employeeId}</div>
                    <span className="text-[10px] text-[#9AA39C] font-mono font-normal">{rec.employeeId}</span>
                  </td>
                  <td className="px-6 py-4 text-[#66716A]">{rec.department || "Engineering"}</td>
                  <td className="px-6 py-4 font-mono font-semibold text-[#1B2420]">
                    {rec.checkInTime || "—"}
                  </td>
                  <td className="px-6 py-4 font-mono text-[#66716A]">
                    {rec.checkOutTime || "—"}
                  </td>
                  <td className="px-6 py-4 font-mono text-[#24503F] font-bold">
                    {rec.workingHours ? `${rec.workingHours} hrs` : "—"}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={rec.status}>{rec.status || "PRESENT"}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
