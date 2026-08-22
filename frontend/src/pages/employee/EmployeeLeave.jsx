import React, { useState, useEffect } from "react";
import { Calendar, Plus, RefreshCw, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import { leaveApi } from "../../services/leaveApi";
import { SummaryKpiCard } from "../../components/cards/SummaryKpiCard";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { useNotification } from "../../context/NotificationContext";

export function EmployeeLeave() {
  const { addToast } = useNotification();
  const [balance, setBalance] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Leave Form State
  const [formData, setFormData] = useState({
    leaveType: "PAID_LEAVE",
    startDate: "2026-08-25",
    endDate: "2026-08-27",
    reason: "",
  });

  async function loadData() {
    setLoading(true);
    try {
      const [balData, leavesData] = await Promise.allSettled([
        leaveApi.getMyBalance(),
        leaveApi.getMyLeaves(),
      ]);

      if (balData.status === "fulfilled" && balData.value) setBalance(balData.value);
      if (leavesData.status === "fulfilled" && leavesData.value) setLeaves(leavesData.value);
    } catch (err) {
      console.error("Leave load error", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateLeave = async (e) => {
    e.preventDefault();
    try {
      const res = await leaveApi.createLeaveRequest(formData);
      addToast(
        res?.availabilityWarning
          ? "Leave request submitted. (Note: Capacity impact warning surfaced to HR)."
          : "Leave request submitted successfully.",
        "success"
      );
      setIsModalOpen(false);
      setFormData({
        leaveType: "PAID_LEAVE",
        startDate: "",
        endDate: "",
        reason: "",
      });
      loadData();
    } catch (err) {
      addToast(err.message || "Failed to submit leave request.", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#1B2420]">Leave Management & Accruals</h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Submit time-off requests, check leave balances, and view approval statuses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={loadData}
            loading={loading}
            className="text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="text-xs font-bold"
          >
            <Plus className="w-3.5 h-3.5 mr-1" /> Apply for Leave
          </Button>
        </div>
      </div>

      {/* Leave Balances KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryKpiCard
          title="PAID LEAVE ACCRUAL"
          value={`${balance?.remainingPaidLeave ?? 18} Days`}
          subtitle={`${balance?.usedPaidLeave ?? 6} days used of ${balance?.totalPaidLeave ?? 24}`}
          icon={Calendar}
          color="success"
        />
        <SummaryKpiCard
          title="SICK LEAVE BALANCE"
          value={`${balance?.remainingSickLeave ?? 10} Days`}
          subtitle={`${balance?.usedSickLeave ?? 2} days used of ${balance?.totalSickLeave ?? 12}`}
          icon={Clock}
          color="info"
        />
        <SummaryKpiCard
          title="UNPAID LEAVE TAKEN"
          value={`${balance?.unpaidLeaveTaken ?? 0} Days`}
          subtitle="Unexcused / Unpaid days"
          icon={AlertTriangle}
          color="default"
        />
      </div>

      {/* Leave Request History Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#E4E1D3] flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B2420]">
            My Leave Request History
          </h2>
          <span className="text-xs text-[#66716A]">{leaves.length} Submissions</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Leave Code</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Start Date</th>
                <th className="px-6 py-3">End Date</th>
                <th className="px-6 py-3">Reason</th>
                <th className="px-6 py-3">Capacity Impact</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60">
              {leaves.map((l) => (
                <tr key={l.id || l.leaveCode} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-[#1B2420]">
                    {l.leaveCode || `LV-${l.id}`}
                  </td>
                  <td className="px-6 py-4 font-semibold text-[#1B2420]">
                    {l.leaveType?.replace(/_/g, " ") || "Paid Leave"}
                  </td>
                  <td className="px-6 py-4 font-mono text-[#66716A]">{l.startDate}</td>
                  <td className="px-6 py-4 font-mono text-[#66716A]">{l.endDate}</td>
                  <td className="px-6 py-4 text-[#66716A] max-w-xs truncate" title={l.reason}>
                    {l.reason || "—"}
                  </td>
                  <td className="px-6 py-4">
                    {l.availabilityRatio !== undefined ? (
                      <span className={`font-bold ${l.availabilityWarning ? "text-[#BE5238]" : "text-[#3E8368]"}`}>
                        {l.availabilityRatio}%
                      </span>
                    ) : (
                      <span className="text-[#9AA39C]">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Badge status={l.status}>{l.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Apply Leave Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Apply for Time Off"
      >
        <form onSubmit={handleCreateLeave} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#1B2420] mb-1">Leave Type</label>
            <select
              value={formData.leaveType}
              onChange={(e) => setFormData({ ...formData, leaveType: e.target.value })}
              className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
            >
              <option value="PAID_LEAVE">Paid Leave (Annual)</option>
              <option value="SICK_LEAVE">Sick Leave</option>
              <option value="CASUAL_LEAVE">Casual Leave</option>
              <option value="UNPAID_LEAVE">Unpaid Leave</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">Start Date</label>
              <input
                type="date"
                required
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">End Date</label>
              <input
                type="date"
                required
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#1B2420] mb-1">Reason for Leave</label>
            <textarea
              required
              rows={3}
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              placeholder="Brief explanation for your manager and HR..."
              className="w-full p-3 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] focus:outline-none focus:border-[#24503F]"
            />
          </div>

          <div className="p-3 bg-[#DFEAE3]/40 rounded-xl border border-[#3E8368]/20 flex items-start gap-2 text-[11px] text-[#24503F]">
            <CheckCircle2 className="w-4 h-4 text-[#3E8368] shrink-0 mt-0.5" />
            <span>DAYFLOW will automatically compute team availability impact during your requested window.</span>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" className="font-bold">
              Submit Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
