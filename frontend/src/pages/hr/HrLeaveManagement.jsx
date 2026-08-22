import React, { useState, useEffect } from "react";
import { Calendar, CheckCircle2, XCircle, AlertTriangle, RefreshCw, Filter, Users } from "lucide-react";
import { leaveApi } from "../../services/leaveApi";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { useNotification } from "../../context/NotificationContext";

export function HrLeaveManagement() {
  const { addToast } = useNotification();
  const [leaves, setLeaves] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [deptFilter, setDeptFilter] = useState("All");
  const [loading, setLoading] = useState(false);

  // Reject Modal State
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedLeaveId, setSelectedLeaveId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");

  async function loadLeaves() {
    setLoading(true);
    try {
      const data = await leaveApi.getAllLeaves({
        status: statusFilter,
        department: deptFilter,
      });
      if (data) setLeaves(data);
    } catch (err) {
      console.error("Error loading leaves", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeaves();
  }, [statusFilter, deptFilter]);

  const handleApprove = async (id) => {
    try {
      await leaveApi.approveLeave(id);
      addToast("Leave request approved successfully.", "success");
      setLeaves((prev) =>
        prev.map((l) => (l.id === id || l.leaveCode === String(id) ? { ...l, status: "APPROVED" } : l))
      );
    } catch (err) {
      addToast(err.message || "Failed to approve leave.", "error");
    }
  };

  const handleOpenReject = (id) => {
    setSelectedLeaveId(id);
    setRejectReason("");
    setRejectModalOpen(true);
  };

  const handleConfirmReject = async (e) => {
    e.preventDefault();
    if (!selectedLeaveId) return;
    try {
      await leaveApi.rejectLeave(selectedLeaveId, rejectReason);
      addToast("Leave request rejected.", "info");
      setLeaves((prev) =>
        prev.map((l) => (l.id === selectedLeaveId || l.leaveCode === String(selectedLeaveId) ? { ...l, status: "REJECTED" } : l))
      );
      setRejectModalOpen(false);
    } catch (err) {
      addToast(err.message || "Failed to reject leave.", "error");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#1B2420]">Leave Management & Team Availability</h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Evaluate capacity impacts and manage organization-wide leave requests.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadLeaves}
          loading={loading}
          className="text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="text-xs font-bold text-[#1B2420] uppercase tracking-wider">
          Leave Requests Queue
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter className="w-4 h-4 text-[#66716A]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-white border border-[#E4E1D3] rounded-xl text-[#1B2420]"
          >
            <option value="All">All Statuses</option>
            <option value="PENDING">Pending Review</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>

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
        </div>
      </div>

      {/* Leaves Queue Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Employee</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Dates</th>
                <th className="px-6 py-3">Team Capacity Impact</th>
                <th className="px-6 py-3">Reason</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60">
              {leaves.map((leave) => {
                const isPending = leave.status === "PENDING";
                const isWarning = leave.availabilityWarning || (leave.availabilityRatio !== undefined && leave.availabilityRatio < 50);

                return (
                  <tr key={leave.id || leave.leaveCode} className="hover:bg-[#FAFAF7] transition-colors">
                    <td className="px-6 py-4 font-bold text-[#1B2420]">
                      <div>{leave.employeeName || leave.employeeId}</div>
                      <span className="text-[10px] text-[#66716A] font-normal">{leave.department || "Engineering"}</span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-[#1B2420]">
                      {leave.leaveType?.replace(/_/g, " ") || "Paid Leave"}
                    </td>
                    <td className="px-6 py-4 font-mono text-[#66716A]">
                      {leave.startDate} → {leave.endDate}
                    </td>
                    <td className="px-6 py-4">
                      {leave.availabilityRatio !== undefined ? (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 font-bold">
                            <span className={isWarning ? "text-[#BE5238]" : "text-[#3E8368]"}>
                              {leave.availabilityRatio}%
                            </span>
                            {isWarning && (
                              <span className="text-[9px] font-bold px-1.5 py-0.2 bg-[#F6E0D7] text-[#BE5238] rounded">
                                CAPACITY RISK
                              </span>
                            )}
                          </div>
                          <div className="w-24 h-1.5 bg-[#E4E1D3] rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${isWarning ? "bg-[#BE5238]" : "bg-[#3E8368]"}`}
                              style={{ width: `${leave.availabilityRatio}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="text-[#9AA39C]">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-[#66716A] max-w-xs truncate" title={leave.reason}>
                      {leave.reason || "Personal"}
                    </td>
                    <td className="px-6 py-4">
                      <Badge status={leave.status}>{leave.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {isPending ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleApprove(leave.id)}
                            className="text-xs font-bold"
                          >
                            Approve
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleOpenReject(leave.id)}
                            className="text-xs text-[#BE5238] hover:bg-[#F6E0D7]"
                          >
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#9AA39C] font-medium">Decided</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reject Modal */}
      <Modal
        isOpen={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Leave Request"
      >
        <form onSubmit={handleConfirmReject} className="space-y-4 text-xs">
          <p className="text-[#66716A]">
            Please provide an optional explanation for rejecting this leave request:
          </p>
          <textarea
            required
            rows={3}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="e.g. Critical sprint milestone; team availability currently below 50% threshold."
            className="w-full p-3 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] focus:outline-none focus:border-[#BE5238]"
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setRejectModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="danger" size="sm" className="font-bold">
              Confirm Rejection
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
