import React, { useState, useEffect } from "react";
import { Users, Search, Filter, Mail, Phone, MapPin, Building, Calendar, Wallet, Plus, RefreshCw, X } from "lucide-react";
import { employeeApi } from "../../services/employeeApi";
import { Badge } from "../../components/ui/Badge";
import { Drawer } from "../../components/ui/Drawer";
import { Modal } from "../../components/ui/Modal";
import { Button } from "../../components/ui/Button";
import { useNotification } from "../../context/NotificationContext";

export function HrEmployeeDirectory() {
  const { addToast } = useNotification();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Employee Form State
  const [newEmp, setNewEmp] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    department: "Engineering",
    position: "Software Engineer",
    phone: "",
    address: "",
  });

  async function loadDirectory() {
    setLoading(true);
    try {
      const data = await employeeApi.getAllEmployees({
        department: deptFilter,
        status: statusFilter,
        search,
      });
      if (data) setEmployees(data);
    } catch (e) {
      console.error("Error loading directory", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDirectory();
  }, [deptFilter, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadDirectory();
  };

  const handleCreateEmployee = async (e) => {
    e.preventDefault();
    try {
      await employeeApi.createEmployee(newEmp);
      addToast(`Employee ${newEmp.firstName} ${newEmp.lastName} created successfully.`, "success");
      setIsAddModalOpen(false);
      setNewEmp({
        employeeId: "",
        firstName: "",
        lastName: "",
        email: "",
        department: "Engineering",
        position: "Software Engineer",
        phone: "",
        address: "",
      });
      loadDirectory();
    } catch (err) {
      addToast(err.message || "Failed to create employee", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#1B2420]">Workforce Directory</h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Search workforce profiles, department rosters, and complete employee records.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadDirectory}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            className="text-xs font-bold"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Add Employee
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 items-center justify-between">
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

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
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
            <option value="ACTIVE">Active</option>
            <option value="ON_LEAVE">On Leave</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
        </div>
      </form>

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
                <th className="px-6 py-3">Joining Date</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60 text-xs">
              {employees.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#66716A]">
                    No employees matching current filter criteria.
                  </td>
                </tr>
              ) : (
                employees.map((emp) => {
                  const empName = emp.name || `${emp.firstName || ""} ${emp.lastName || ""}`.trim() || emp.employeeId;
                  return (
                    <tr
                      key={emp.id || emp.employeeId}
                      onClick={() => setSelectedEmployee(emp)}
                      className="hover:bg-[#FAFAF7] transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#DFEAE3] text-[#24503F] font-bold text-xs flex items-center justify-center">
                            {empName.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <div>
                            <span className="font-bold text-[#1B2420] block">{empName}</span>
                            <span className="text-[10px] text-[#9AA39C] font-mono">{emp.employeeId || emp.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-[#66716A]">{emp.department || emp.dept}</td>
                      <td className="px-6 py-4 font-semibold text-[#1B2420]">{emp.position}</td>
                      <td className="px-6 py-4">
                        <Badge status={emp.status}>{emp.status || "ACTIVE"}</Badge>
                      </td>
                      <td className="px-6 py-4 text-[#66716A] font-mono">
                        {emp.joiningDate || "2023-01-01"}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEmployee(emp);
                          }}
                          className="px-2.5 py-1 text-xs font-semibold text-[#24503F] hover:bg-[#DFEAE3] rounded-lg transition-colors"
                        >
                          View Profile
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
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
                {(selectedEmployee.name || selectedEmployee.firstName || "U")[0]}
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#1B2420]">
                  {selectedEmployee.name || `${selectedEmployee.firstName || ""} ${selectedEmployee.lastName || ""}`.trim()}
                </h4>
                <p className="text-xs font-semibold text-[#24503F]">{selectedEmployee.position}</p>
                <div className="flex gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#FAFAF7] text-[#66716A] border border-[#E4E1D3]">
                    {selectedEmployee.employeeId || selectedEmployee.id}
                  </span>
                  <Badge status={selectedEmployee.status}>{selectedEmployee.status || "ACTIVE"}</Badge>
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
                <span>{selectedEmployee.phone || "+91 98765 43210"}</span>
              </div>
              <div className="flex items-center gap-2 text-[#1B2420]">
                <MapPin className="w-4 h-4 text-[#9AA39C]" />
                <span>{selectedEmployee.address || "Bengaluru, Karnataka"}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E1D3] space-y-3 text-xs">
              <h5 className="font-bold text-[#66716A] uppercase tracking-wider text-[10px]">
                Department & Roster Details
              </h5>
              <div className="flex justify-between py-1 border-b border-[#E4E1D3]/40">
                <span className="text-[#66716A]">Department</span>
                <span className="font-semibold text-[#1B2420]">{selectedEmployee.department || selectedEmployee.dept}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#E4E1D3]/40">
                <span className="text-[#66716A]">Joining Date</span>
                <span className="font-mono font-semibold text-[#1B2420]">{selectedEmployee.joiningDate || "2023-01-01"}</span>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      {/* Add Employee Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Workforce Member"
      >
        <form onSubmit={handleCreateEmployee} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">First Name</label>
              <input
                type="text"
                required
                value={newEmp.firstName}
                onChange={(e) => setNewEmp({ ...newEmp, firstName: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">Last Name</label>
              <input
                type="text"
                required
                value={newEmp.lastName}
                onChange={(e) => setNewEmp({ ...newEmp, lastName: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">Employee ID</label>
              <input
                type="text"
                required
                value={newEmp.employeeId}
                onChange={(e) => setNewEmp({ ...newEmp, employeeId: e.target.value })}
                placeholder="EMP1010"
                className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">Department</label>
              <select
                value={newEmp.department}
                onChange={(e) => setNewEmp({ ...newEmp, department: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              >
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Sales">Sales</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#1B2420] mb-1">Work Email</label>
            <input
              type="email"
              required
              value={newEmp.email}
              onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
              className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#1B2420] mb-1">Position / Title</label>
            <input
              type="text"
              required
              value={newEmp.position}
              onChange={(e) => setNewEmp({ ...newEmp, position: e.target.value })}
              className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Employee
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
