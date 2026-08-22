import React, { useState, useEffect } from "react";
import { Users, Search, Filter, Mail, Phone, MapPin, Building, Calendar, Wallet } from "lucide-react";
import { employeeApi } from "../../services/employeeApi";
import { Badge } from "../../components/ui/Badge";
import { Drawer } from "../../components/ui/Drawer";
import { formatCurrency } from "../../utils/formatters";

export function HrEmployeeDirectory() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    async function loadDirectory() {
      const data = await employeeApi.getEmployees();
      if (data) setEmployees(data);
    }
    loadDirectory();
  }, []);

  const filtered = employees.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === "All" || e.dept === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Employee Directory</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          Search workforce profiles, department rosters, and complete employee records
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA39C]" />
          <input
            type="text"
            placeholder="Search by name, ID, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#E4E1D3] rounded-xl text-[#1B2420]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-[#66716A]" />
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E4E1D3] rounded-xl text-[#1B2420]"
          >
            <option value="All">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
          </select>
        </div>
      </div>

      {/* Directory Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Employee</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Position</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Leave Balance</th>
                <th className="px-6 py-3 text-right">Compensation</th>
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
                  <td className="px-6 py-4 font-semibold text-[#1B2420]">{emp.position}</td>
                  <td className="px-6 py-4">
                    <Badge status={emp.status}>{emp.status}</Badge>
                  </td>
                  <td className="px-6 py-4 font-semibold text-[#1B2420]">
                    {emp.leaveBalance} days
                  </td>
                  <td className="px-6 py-4 text-right font-mono font-bold text-[#24503F]">
                    {formatCurrency(emp.salary)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comprehensive Employee Detail Drawer */}
      <Drawer
        isOpen={!!selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
        title="Employee Profile Record"
      >
        {selectedEmployee && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 border-b border-[#E4E1D3] pb-4">
              <div className="w-14 h-14 rounded-full bg-[#24503F] text-white font-bold text-lg flex items-center justify-center">
                {selectedEmployee.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#1B2420]">{selectedEmployee.name}</h4>
                <p className="text-xs font-semibold text-[#24503F]">{selectedEmployee.position}</p>
                <div className="flex gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#FAFAF7] text-[#66716A] border border-[#E4E1D3]">
                    {selectedEmployee.id}
                  </span>
                  <Badge status={selectedEmployee.status}>{selectedEmployee.status}</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <h5 className="font-bold text-[#66716A] uppercase tracking-wider text-[10px]">
                Contact & Location
              </h5>
              <div className="flex items-center gap-2 text-[#1B2420]">
                <Mail className="w-4 h-4 text-[#9AA39C]" />
                <span className="font-mono">{selectedEmployee.email}</span>
              </div>
              <div className="flex items-center gap-2 text-[#1B2420]">
                <Phone className="w-4 h-4 text-[#9AA39C]" />
                <span>{selectedEmployee.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-[#1B2420]">
                <MapPin className="w-4 h-4 text-[#9AA39C]" />
                <span>{selectedEmployee.address}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E1D3] space-y-3 text-xs">
              <h5 className="font-bold text-[#66716A] uppercase tracking-wider text-[10px]">
                HR & Compensation Summary
              </h5>
              <div className="flex justify-between py-1 border-b border-[#E4E1D3]/40">
                <span className="text-[#66716A]">Department</span>
                <span className="font-semibold text-[#1B2420]">{selectedEmployee.dept}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E4E1D3]/40">
                <span className="text-[#66716A]">Leave Balance</span>
                <span className="font-bold text-[#1B2420]">{selectedEmployee.leaveBalance} days</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E4E1D3]/40">
                <span className="text-[#66716A]">Monthly Net Salary</span>
                <span className="font-mono font-bold text-[#24503F]">
                  {formatCurrency(selectedEmployee.salary)}
                </span>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
