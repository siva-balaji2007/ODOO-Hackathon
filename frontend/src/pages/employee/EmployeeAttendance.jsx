import React, { useState, useEffect } from "react";
import { Clock, Calendar, CheckCircle2, AlertTriangle, UserX } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { attendanceApi } from "../../services/attendanceApi";
import { Badge } from "../../components/ui/Badge";
import { FlowBar } from "../../components/cards/FlowBar";

export function EmployeeAttendance() {
  const { user } = useAuth();
  const [weekly, setWeekly] = useState([]);
  const [stats, setStats] = useState({ rate: 94, presentDays: 18, lateDays: 2, leaveDays: 3 });

  useEffect(() => {
    async function loadData() {
      const wData = await attendanceApi.getWeeklyAttendance(user?.id);
      if (wData) setWeekly(wData);

      const sData = await attendanceApi.getAttendanceStats(user?.id);
      if (sData) setStats(sData);
    }
    loadData();
  }, [user]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Attendance & Time Tracking</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          View your check-in history, weekly breakdown, and monthly statistics
        </p>
      </div>

      {/* Today's Live Status */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#DEEEE4] text-[#3E8368] flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-[#66716A] block">Today's Status</span>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge status="Present">Present</Badge>
              <span className="text-xs font-mono font-semibold text-[#1B2420]">
                09:08 AM → In Progress
              </span>
            </div>
          </div>
        </div>

        <div className="w-full md:w-64">
          <span className="text-[11px] text-[#66716A] font-semibold block mb-1">
            Workday Timeline Progress
          </span>
          <FlowBar checkIn="09:08" checkOut="-" />
        </div>
      </div>

      {/* Weekly View Component */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] p-6 shadow-xs">
        <h3 className="text-sm font-bold text-[#1B2420] mb-4">Weekly Attendance Breakdown</h3>
        <div className="grid grid-cols-5 gap-3">
          {weekly.map((day, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-[#E4E1D3] bg-[#FAFAF7] text-center space-y-2"
            >
              <span className="text-xs font-bold text-[#66716A] block uppercase">
                {day.day}
              </span>
              <div className="flex justify-center">
                <Badge status={day.status}>{day.status[0]}</Badge>
              </div>
              <span className="text-xs font-mono text-[#1B2420] block">{day.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] block font-semibold">ATTENDANCE RATE</span>
          <span className="text-2xl font-bold text-[#24503F] block mt-2">{stats.rate}%</span>
          <span className="text-[10px] text-[#3E8368] font-semibold mt-1 block">Monthly Target Met</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] block font-semibold">DAYS PRESENT</span>
          <span className="text-2xl font-bold text-[#1B2420] block mt-2">{stats.presentDays}</span>
          <span className="text-[10px] text-[#66716A] mt-1 block">Out of 23 working days</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] block font-semibold">LATE CHECK-INS</span>
          <span className="text-2xl font-bold text-[#D97706] block mt-2">{stats.lateDays}</span>
          <span className="text-[10px] text-[#D97706] font-semibold mt-1 block">Within permissible limit</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] block font-semibold">LEAVES TAKEN</span>
          <span className="text-2xl font-bold text-[#1D4ED8] block mt-2">{stats.leaveDays}</span>
          <span className="text-[10px] text-[#66716A] mt-1 block">Approved leave days</span>
        </div>
      </div>
    </div>
  );
}
