import React, { useState, useEffect } from "react";
import { Sunrise, Sunset, Clock } from "lucide-react";
import { Button } from "../ui/Button";
import { attendanceApi } from "../../services/attendanceApi";
import { useNotification } from "../../context/NotificationContext";

export function HeroAttendanceCard({ employeeId }) {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [workingDuration, setWorkingDuration] = useState("00h 00m");
  const [loading, setLoading] = useState(false);
  const { addToast } = useNotification();

  useEffect(() => {
    async function fetchTodayStatus() {
      const res = await attendanceApi.getTodayStatus(employeeId);
      setIsCheckedIn(res.isCheckedIn);
      setCheckInTime(res.checkInTime);
      setCheckOutTime(res.checkOutTime);
    }
    fetchTodayStatus();
  }, [employeeId]);

  useEffect(() => {
    let interval;
    if (isCheckedIn && checkInTime) {
      const calculateDiff = () => {
        const [h, m] = checkInTime.split(":").map(Number);
        const now = new Date();
        const start = new Date();
        start.setHours(h, m, 0);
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
  }, [isCheckedIn, checkInTime]);

  const handleCheckIn = async () => {
    setLoading(true);
    try {
      const res = await attendanceApi.checkIn(employeeId);
      setIsCheckedIn(true);
      setCheckInTime(res.checkInTime);
      addToast(`Checked in successfully at ${res.checkInTime}`, "success");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setLoading(true);
    try {
      const res = await attendanceApi.checkOut(employeeId);
      setIsCheckedIn(false);
      setCheckOutTime(res.checkOutTime);
      addToast(`Checked out successfully at ${res.checkOutTime}`, "info");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E4E1D3] p-6 shadow-xs relative overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#66716A]">
          TODAY'S WORKDAY
        </span>

        {isCheckedIn ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#DEEEE4] text-[#3E8368]">
            <span className="w-2 h-2 rounded-full bg-[#3E8368] animate-ping" />
            CHECKED IN
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FAFAF7] text-[#66716A] border border-[#E4E1D3]">
            <span className="w-2 h-2 rounded-full bg-[#9AA39C]" />
            NOT CHECKED IN
          </span>
        )}
      </div>

      {isCheckedIn ? (
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-[#66716A] block">Check-in Time</span>
              <span className="text-2xl font-bold text-[#1B2420]">{checkInTime} AM</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#66716A] block">Working Duration</span>
              <span className="text-2xl font-mono font-bold text-[#24503F]">
                {workingDuration}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E4E1D3] flex items-center justify-between">
            <p className="text-xs text-[#66716A]">Standard shift: 09:00 AM — 06:00 PM</p>
            <Button
              variant="outline"
              size="md"
              loading={loading}
              onClick={handleCheckOut}
              className="text-[#BE5238] border-[#BE5238]/30 hover:bg-[#F6E0D7]"
            >
              <Sunset className="w-4 h-4 mr-1.5" /> Check Out
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <p className="text-sm text-[#66716A] mb-1">Your workday starts at 09:00 AM</p>
            <p className="text-xs text-[#9AA39C]">
              {checkOutTime ? `Last check-out was at ${checkOutTime}` : "Ready to begin your tasks?"}
            </p>
          </div>

          <div className="pt-3 flex items-center justify-between border-t border-[#E4E1D3]">
            <span className="text-xs text-[#66716A] flex items-center gap-1">
              <Clock className="w-4 h-4 text-[#24503F]" /> Shift: 9:00 AM - 6:00 PM
            </span>

            <Button
              variant="primary"
              size="md"
              loading={loading}
              onClick={handleCheckIn}
            >
              <Sunrise className="w-4 h-4 mr-1.5" /> Check In
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
