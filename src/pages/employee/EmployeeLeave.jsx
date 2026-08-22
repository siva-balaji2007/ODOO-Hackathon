import React, { useState, useEffect } from "react";
import { CalendarDays, Plus, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { leaveApi } from "../../services/leaveApi";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { Modal } from "../../components/ui/Modal";
import { useNotification } from "../../context/NotificationContext";

export function EmployeeLeave() {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [balance, setBalance] = useState({ paidLeave: 8, sickLeave: 4, unpaidLeave: 0 });
  const [requests, setRequests] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [leaveType, setLeaveType] = useState("Paid Leave");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    async function loadLeaveData() {
      const bal = await leaveApi.getLeaveBalance(user?.id);
      if (bal) setBalance(bal);

      const reqs = await leaveApi.getLeaveRequests(user?.id);
      if (reqs) setRequests(reqs);
    }
    loadLeaveData();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const newReq = await leaveApi.applyLeave({
        employeeId: user?.id,
        employeeName: user?.name,
        department: user?.dept || "Engineering",
        leaveType,
        startDate,
        endDate,
        reason,
        days: 2,
      });

      setRequests((prev) => [newReq, ...prev]);
      addToast("Leave request submitted successfully. Status: PENDING", "success");
      setIsModalOpen(false);
      setReason("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#1B2420]">Leave Management</h2>
          <p className="text-xs text-[#66716A] mt-0.5">
            View balances and submit time-off requests to HR
          </p>
        </div>
        <Button variant="primary" size="md" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4 mr-1.5" /> Request Leave
        </Button>
      </div>

      {/* Leave Balances Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold block">PAID LEAVE</span>
          <span className="text-3xl font-bold text-[#24503F] mt-2 block">{balance.paidLeave} days</span>
          <span className="text-[10px] text-[#66716A] mt-1 block">Annual allocation remaining</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold block">SICK LEAVE</span>
          <span className="text-3xl font-bold text-[#1D4ED8] mt-2 block">{balance.sickLeave} days</span>
          <span className="text-[10px] text-[#66716A] mt-1 block">Medical leave remaining</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold block">UNPAID LEAVE</span>
          <span className="text-3xl font-bold text-[#66716A] mt-2 block">—</span>
          <span className="text-[10px] text-[#66716A] mt-1 block">Loss of pay days</span>
        </div>
      </div>

      {/* Leave History Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-[#E4E1D3] bg-[#FAFAF7]">
          <h3 className="text-sm font-bold text-[#1B2420]">Leave Request History</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7]/50 text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Dates</th>
                <th className="px-6 py-3">Duration</th>
                <th className="px-6 py-3">Reason</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60 text-xs">
              {requests.map((r) => (
                <tr key={r.id} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="px-6 py-4 font-semibold text-[#1B2420]">{r.leaveType}</td>
                  <td className="px-6 py-4 font-mono text-[#66716A]">
                    {r.startDate} — {r.endDate}
                  </td>
                  <td className="px-6 py-4 text-[#1B2420] font-semibold">{r.days} days</td>
                  <td className="px-6 py-4 text-[#66716A] italic">{r.reason || "—"}</td>
                  <td className="px-6 py-4 text-right">
                    <Badge status={r.status}>{r.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Leave Request Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Apply for Leave"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Leave Type</label>
            <select
              value={leaveType}
              onChange={(e) => setLeaveType(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
            >
              <option value="Paid Leave">Paid Leave ({balance.paidLeave} days left)</option>
              <option value="Sick Leave">Sick Leave ({balance.sickLeave} days left)</option>
              <option value="Unpaid Leave">Unpaid Leave</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1B2420] mb-1">Start Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1B2420] mb-1">End Date</label>
              <input
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1B2420] mb-1">Reason</label>
            <textarea
              rows={3}
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Provide a brief explanation for your leave request..."
              className="w-full px-3 py-2 text-xs bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] placeholder-[#9AA39C]"
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-[#E4E1D3]">
            <Button variant="ghost" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md" loading={loading}>
              Submit Request
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
