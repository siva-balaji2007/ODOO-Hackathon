import React, { useState, useEffect } from "react";
import { Clock, AlertTriangle, Search, Filter } from "lucide-react";
import { employeeApi } from "../../services/employeeApi";
import { Badge } from "../../components/ui/Badge";
import { Drawer } from "../../components/ui/Drawer";
import { FlowBar } from "../../components/cards/FlowBar";

export function HrAttendance() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    async function loadWorkforce() {
      const data = await employeeApi.getEmployees();
      if (data) setEmployees(data);
    }
    loadWorkforce();
  }, []);

  const filtered = employees.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.dept.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Workforce Attendance Monitoring</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          Real-time check-in logs, late flags, and employee attendance drawers
        </p>
      </div>

      {/* Workforce Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold">PRESENT</span>
          <span className="text-2xl font-bold text-[#3E8368] block mt-1">103</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold">LATE CHECK-INS</span>
          <span className="text-2xl font-bold text-[#D97706] block mt-1">8</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold">ABSENT</span>
          <span className="text-2xl font-bold text-[#BE5238] block mt-1">9</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold">ON LEAVE</span>
          <span className="text-2xl font-bold text-[#1D4ED8] block mt-1">8</span>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA39C]" />
          <input
            type="text"
            placeholder="Search employee or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E4E1D3] rounded-xl text-[#1B2420]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#66716A]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E4E1D3] rounded-xl text-[#1B2420]"
          >
            <option value="All">All Statuses</option>
            <option value="Present">Present</option>
            <option value="Late">Late</option>
            <option value="Leave">Leave</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
      </div>

      {/* Workforce Attendance Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Employee</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Check-in</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Anomaly Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60 text-xs">
              {filtered.map((emp) => (
                <tr
                  key={emp.id}
                  onClick={() => setSelectedEmployee(emp)}
                  className="hover:bg-[#FAFAF7] transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#DFEAE3] text-[#24503F] font-bold text-xs flex items-center justify-center">
                        {emp.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <span className="font-bold text-[#1B2420] block">{emp.name}</span>
                        <span className="text-[10px] text-[#9AA39C] font-mono">{emp.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#66716A]">{emp.dept}</td>
                  <td className="px-6 py-4 font-mono font-semibold text-[#1B2420]">
                    {emp.checkIn || "—"}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={emp.status}>{emp.status}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {emp.anomalyFlag ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#D97706] bg-[#FEF3C7] px-2.5 py-1 rounded-full">
                        <AlertTriangle className="w-3.5 h-3.5" /> 3 Late Check-ins
                      </span>
                    ) : (
                      <span className="text-[#9AA39C]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Employee Detail Drawer */}
      <Drawer
        isOpen={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        title="Employee Attendance Detail"
      >
        {selectedEmployee && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 border-b border-[#E4E1D3] pb-4">
              <div className="w-12 h-12 rounded-full bg-[#24503F] text-white font-bold text-base flex items-center justify-center">
                {selectedEmployee.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h4 className="text-base font-bold text-[#1B2420]">{selectedEmployee.name}</h4>
                <p className="text-xs text-[#66716A]">
                  {selectedEmployee.position} · {selectedEmployee.dept}
                </p>
                <span className="text-[10px] text-[#9AA39C] font-mono block mt-0.5">
                  ID: {selectedEmployee.id}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-bold uppercase tracking-wider text-[#66716A]">
                Today's Workday Flow
              </h5>
              <FlowBar checkIn={selectedEmployee.checkIn} checkOut={selectedEmployee.checkOut} />
            </div>

            {selectedEmployee.anomalyFlag && (
              <div className="p-4 rounded-2xl bg-[#FEF3C7] border border-[#D97706]/30 text-xs text-[#D97706] space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="w-4 h-4" /> Attendance Anomaly Detected
                </div>
                <p className="leading-relaxed text-[#1B2420]">
                  {selectedEmployee.anomalyReason || "Employee logged 3 late check-ins in 5 days."}
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-[#E4E1D3] space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-[#E4E1D3]/40">
                <span className="text-[#66716A]">Leave Balance</span>
                <span className="font-bold text-[#1B2420]">{selectedEmployee.leaveBalance} days</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E4E1D3]/40">
                <span className="text-[#66716A]">Work Email</span>
                <span className="font-mono text-[#1B2420]">{selectedEmployee.email}</span>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
