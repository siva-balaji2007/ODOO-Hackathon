import React, { useState, useEffect } from "react";
import { User, Mail, Phone, MapPin, Building, Calendar, Shield, Save, Lock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { employeeApi } from "../../services/employeeApi";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { useNotification } from "../../context/NotificationContext";

export function EmployeeProfile() {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [profile, setProfile] = useState(null);
  const [phone, setPhone] = useState("+91 98765 43210");
  const [address, setAddress] = useState("Bengaluru, Karnataka");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      try {
        const empId = user?.employeeId || user?.id || "EMP1001";
        const res = await employeeApi.getEmployeeByEmployeeId(empId);
        if (res) {
          setProfile(res);
          if (res.phone) setPhone(res.phone);
          if (res.address) setAddress(res.address);
        }
      } catch (err) {
        console.error("Profile error", err);
      } finally {
        setLoading(false);
      }
    }
    loadProfile();
  }, [user]);

  const handleSavePersonal = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const empId = profile?.id || 1;
      await employeeApi.updatePersonalProfile(empId, { phone, address });
      addToast("Personal contact profile updated successfully.", "success");
    } catch (err) {
      addToast(err.message || "Failed to update profile.", "error");
    } finally {
      setSaving(false);
    }
  };

  const name = profile?.name || `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim() || user?.name || "Arun Kumar";
  const empId = profile?.employeeId || user?.employeeId || "EMP1001";
  const department = profile?.department || user?.department || "Engineering";
  const position = profile?.position || "Senior Full Stack Engineer";
  const email = profile?.email || user?.email || "arun@dayflow.io";

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="border-b border-[#E4E1D3] pb-4">
        <h1 className="text-xl font-bold text-[#1B2420]">Employee Profile & Settings</h1>
        <p className="text-xs text-[#66716A] mt-0.5">
          View corporate employment record and manage personal contact details.
        </p>
      </div>

      {/* Profile Overview Card */}
      <div className="p-6 rounded-3xl bg-white border border-[#E4E1D3] shadow-xs flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#24503F] to-[#3E8368] text-white flex items-center justify-center font-black text-2xl shadow-sm">
          {name.split(" ").map((n) => n[0]).join("")}
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-[#1B2420]">{name}</h2>
            <Badge status="ACTIVE">ACTIVE</Badge>
          </div>
          <p className="text-xs font-semibold text-[#24503F]">{position} • {department}</p>
          <div className="flex flex-wrap gap-2 text-xs text-[#66716A] pt-1">
            <span className="font-mono bg-[#FAFAF7] px-2 py-0.5 rounded border border-[#E4E1D3]">
              ID: {empId}
            </span>
            <span className="font-mono bg-[#FAFAF7] px-2 py-0.5 rounded border border-[#E4E1D3]">
              {email}
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Corporate Info (Read Only) & Editable Personal Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Read-Only Corporate Information */}
        <div className="p-6 rounded-3xl bg-[#FAFAF7] border border-[#E4E1D3] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#66716A] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#9AA39C]" /> Corporate Record (Managed by HR)
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[#66716A] block">Department</span>
              <span className="font-semibold text-[#1B2420]">{department}</span>
            </div>
            <div>
              <span className="text-[#66716A] block">Job Title / Designation</span>
              <span className="font-semibold text-[#1B2420]">{position}</span>
            </div>
            <div>
              <span className="text-[#66716A] block">Corporate Email</span>
              <span className="font-mono font-semibold text-[#1B2420]">{email}</span>
            </div>
            <div>
              <span className="text-[#66716A] block">Date of Joining</span>
              <span className="font-mono font-semibold text-[#1B2420]">March 15, 2023</span>
            </div>
            <div>
              <span className="text-[#66716A] block">Employment Classification</span>
              <span className="font-semibold text-[#1B2420]">Full-Time Regular</span>
            </div>
          </div>
        </div>

        {/* Editable Personal Information */}
        <div className="p-6 rounded-3xl bg-white border border-[#E4E1D3] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#24503F] flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" /> Personal Contact Details
            </h3>
          </div>

          <form onSubmit={handleSavePersonal} className="space-y-3.5 text-xs">
            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] focus:outline-none focus:border-[#24503F]"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#1B2420] mb-1">Residential Address</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#9AA39C] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-[#FAFAF7] border border-[#E4E1D3] rounded-xl text-[#1B2420] focus:outline-none focus:border-[#24503F]"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={saving}
                className="w-full font-bold"
              >
                <Save className="w-4 h-4 mr-1.5" /> Save Personal Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
