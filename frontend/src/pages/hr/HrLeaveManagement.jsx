import React, { useState, useEffect } from "react";
import { FileCheck, Filter } from "lucide-react";
import { leaveApi } from "../../services/leaveApi";
import { LeaveImpactCard } from "../../components/cards/LeaveImpactCard";
import { useNotification } from "../../context/NotificationContext";

export function HrLeaveManagement() {
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("Pending");
  const { addToast } = useNotification();

  useEffect(() => {
    async function loadRequests() {
      const data = await leaveApi.getLeaveRequests();
      if (data) setRequests(data);
    }
    loadRequests();
  }, []);

  const handleApprove = async (id) => {
    await leaveApi.updateLeaveStatus(id, "Approved");
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Approved" } : r))
    );
    addToast("Leave request approved successfully. Notification generated.", "success");
  };

  const handleReject = async (id) => {
    await leaveApi.updateLeaveStatus(id, "Rejected");
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: "Rejected" } : r))
    );
    addToast("Leave request rejected.", "warning");
  };

  const filteredRequests = requests.filter((r) => r.status === activeTab);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Leave Management & Team Impact</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          Review leave requests alongside real-time team availability impact indicators
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E4E1D3]">
        {["Pending", "Approved", "Rejected"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === tab
                ? "border-[#24503F] text-[#24503F]"
                : "border-transparent text-[#66716A] hover:text-[#1B2420]"
            }`}
          >
            {tab} Requests (
            {requests.filter((r) => r.status === tab).length})
          </button>
        ))}
      </div>

      {/* Leave Requests Grid */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E4E1D3] p-12 text-center text-xs text-[#9AA39C]">
          No {activeTab.toLowerCase()} leave requests found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRequests.map((req) => (
            <LeaveImpactCard
              key={req.id}
              request={req}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          ))}
        </div>
      )}
    </div>
  );
}
