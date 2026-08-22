import React, { useState, useEffect } from "react";
import { Sunrise, Sunset, Clock, AlertCircle } from "lucide-react";
import { Button } from "../ui/Button";
import { attendanceApi } from "../../services/attendanceApi";
import { useNotification } from "../../context/NotificationContext";

export function HeroAttendanceCard() {
  const [attendance, setAttendance] = useState(null);
  const [workingDuration, setWorkingDuration] = useState("00h 00m");
  const [loading, setLoading] = useState(false);
  const { addToast } = useNotification();

  async function fetchTodayStatus() {
    try {
      const res = await attendanceApi.getTodayAttendance();
      if (res) setAttendance(res);
    } catch (e) {
      console.warn("Failed fetching today attendance", e);
    }
  }

  useEffect(() => {
    fetchTodayStatus();
  }, []);

  const isCheckedIn = !!(attendance?.checkInTime && !attendance?.checkOutTime);
  const isCheckedOut = !!(attendance?.checkInTime && attendance?.checkOutTime);

  useEffect(() => {
    let interval;
    if (isCheckedIn && attendance?.checkInTime) {
      const calculateDiff = () => {
        const timeParts = attendance.checkInTime.split(":");
        const inH = parseInt(timeParts[0], 10);
        const inM = parseInt(timeParts[1], 10);
        const now = new Date();
        const start = new Date();
        start.setHours(inH, inM, 0, 0);
        let diffMs = now - start;
        if (diffMs < 0) diffMs = 0;
        const totalMins = Math.floor(diffMs / (1000 * 60));
        const hrs = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        setWorkingDuration(`${String(hrs).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m`);
      };
      calculateDiff();
      interval = setInterval(calculateDiff, 30000);
    }
    return () => clearInterval(interval);
  }, [isCheckedIn, attendance?.checkInTime]);

  const handleCheckIn = async () => {
    setLoading(true);
    try {
      const res = await attendanceApi.checkIn();
      setAttendance(res);
      addToast(`Checked in successfully at ${res.checkInTime || "now"}`, "success");
    } catch (err) {
      addToast(err.message || "Failed to check in", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setLoading(true);
    try {
      const res = await attendanceApi.checkOut();
      setAttendance(res);
      addToast(`Checked out successfully at ${res.checkOutTime || "now"}`, "info");
    } catch (err) {
      addToast(err.message || "Failed to check out", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
          TODAY'S WORKDAY
        </span>

        {isCheckedIn ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#ECFDF5] text-[#059669] border border-[#10B981]/20">
            <span className="w-2 h-2 rounded-full bg-[#059669] animate-ping" />
            PRESENT ({attendance?.status || "PRESENT"})
          </span>
        ) : isCheckedOut ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#EEF2FF] text-[#4F46E5] border border-[#6366F1]/20">
            COMPLETED ({attendance?.workingHours || "8.5"} hrs)
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0]">
            <span className="w-2 h-2 rounded-full bg-[#94A3B8]" />
            NOT CHECKED IN
          </span>
        )}
      </div>

      {isCheckedIn ? (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-[#64748B] block">Punch-In Timestamp</span>
              <span className="text-2xl font-bold text-[#0F172A] font-mono">{attendance?.checkInTime}</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#64748B] block">Live Working Duration</span>
              <span className="text-2xl font-mono font-bold text-[#4F46E5]">
                {workingDuration}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
            <p className="text-xs text-[#64748B]">Standard shift: 09:00 AM — 06:00 PM</p>
            <Button
              variant="outline"
              size="md"
              loading={loading}
              onClick={handleCheckOut}
              className="text-[#DC2626] border-[#DC2626]/30 hover:bg-[#FEF2F2] font-bold"
            >
              <Sunset className="w-4 h-4 mr-1.5" /> Check Out
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-[#0F172A] mb-1">
              {isCheckedOut ? "Workday shift completed." : "Shift window active: 09:00 AM"}
            </p>
            <p className="text-xs text-[#64748B]">
              {isCheckedOut
                ? `Checked out at ${attendance?.checkOutTime}. Total hours: ${attendance?.workingHours || "8.5"} hrs.`
                : "Record your attendance punch to start tracking working hours."}
            </p>
          </div>

          <div className="pt-3 flex items-center justify-between border-t border-[#E2E8F0]">
            <span className="text-xs text-[#64748B] flex items-center gap-1">
              <Clock className="w-4 h-4 text-[#4F46E5]" /> Standard Shift: 9:00 AM - 6:00 PM
            </span>

            {!isCheckedOut && (
              <Button
                variant="primary"
                size="md"
                loading={loading}
                onClick={handleCheckIn}
                className="font-bold bg-[#4F46E5] hover:bg-[#4338CA] text-white"
              >
                <Sunrise className="w-4 h-4 mr-1.5" /> Check In Now
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
