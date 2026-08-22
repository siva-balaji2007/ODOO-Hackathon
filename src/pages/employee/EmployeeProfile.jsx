import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Building, Calendar, Edit3, Lock, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";
import { useNotification } from "../../context/NotificationContext";
import { employeeApi } from "../../services/employeeApi";

export function EmployeeProfile() {
  const { user } = useAuth();
  const { addToast } = useNotification();
  const [isEditing, setIsEditing] = useState(false);
  const [phone, setPhone] = useState(user?.phone || "+91 98765 43210");
  const [address, setAddress] = useState(user?.address || "Bengaluru, Karnataka");
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await employeeApi.updateProfile(user?.id, { phone, address });
      addToast("Personal information updated successfully", "success");
      setIsEditing(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Employee Profile</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          View your organizational profile and manage personal contact details
        </p>
      </div>

      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl border border-[#E4E1D3] p-8 shadow-xs flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-[#24503F] text-white text-2xl font-bold flex items-center justify-center border-4 border-[#DFEAE3]">
          {user?.name ? user.name.split(" ").map((n) => n[0]).join("") : "U"}
        </div>
        <div className="text-center sm:text-left flex-1">
          <h3 className="text-xl font-bold text-[#1B2420]">{user?.name || "Arun Kumar"}</h3>
          <p className="text-xs font-semibold text-[#24503F] mt-0.5">
            {user?.position || "Software Engineer"}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FAFAF7] text-[#66716A] border border-[#E4E1D3]">
              {user?.id || "EMP1001"}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#DFEAE3] text-[#24503F]">
              {user?.dept || "Engineering"}
            </span>
          </div>
        </div>
      </div>

      {/* Profile Details Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Info (Editable) */}
        <div className="bg-white rounded-3xl border border-[#E4E1D3] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E4E1D3] pb-3">
            <h4 className="text-sm font-bold text-[#1B2420]">Personal Information</h4>
            {!isEditing ? (
              <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                <Edit3 className="w-3.5 h-3.5 mr-1" /> Edit
              </Button>
            ) : (
              <span className="text-xs font-semibold text-[#24503F]">Editing Allowed Fields</span>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-3 text-xs">
            <div>
              <label className="text-[#66716A] font-medium block mb-1">Email (Read Only)</label>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] text-[#1B2420]">
                <Mail className="w-4 h-4 text-[#9AA39C]" />
                <span className="font-mono">{user?.email || "arun@dayflow.io"}</span>
              </div>
            </div>

            <div>
              <label className="text-[#66716A] font-medium block mb-1">Phone Number</label>
              {isEditing ? (
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#24503F] text-[#1B2420] focus:outline-none"
                />
              ) : (
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] text-[#1B2420]">
                  <Phone className="w-4 h-4 text-[#9AA39C]" />
                  <span>{phone}</span>
                </div>
              )}
            </div>

            <div>
              <label className="text-[#66716A] font-medium block mb-1">Address</label>
              {isEditing ? (
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-[#24503F] text-[#1B2420] focus:outline-none"
                />
              ) : (
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] text-[#1B2420]">
                  <MapPin className="w-4 h-4 text-[#9AA39C]" />
                  <span>{address}</span>
                </div>
              )}
            </div>

            {isEditing && (
              <div className="pt-3 flex justify-end gap-2 border-t border-[#E4E1D3]">
                <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" loading={loading}>
                  <Check className="w-3.5 h-3.5 mr-1" /> Save Changes
                </Button>
              </div>
            )}
          </form>
        </div>

        {/* Job Info (Read Only) */}
        <div className="bg-white rounded-3xl border border-[#E4E1D3] p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#E4E1D3] pb-3">
            <h4 className="text-sm font-bold text-[#1B2420]">Job & Organizational Info</h4>
            <span className="text-xs text-[#9AA39C] flex items-center gap-1">
              <Lock className="w-3 h-3" /> Managed by HR
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[#66716A] font-medium block mb-1">Department</span>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] text-[#1B2420]">
                <Building className="w-4 h-4 text-[#9AA39C]" />
                <span className="font-semibold">{user?.dept || "Engineering"}</span>
              </div>
            </div>

            <div>
              <span className="text-[#66716A] font-medium block mb-1">Position / Designation</span>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] text-[#1B2420]">
                <User className="w-4 h-4 text-[#9AA39C]" />
                <span className="font-semibold">{user?.position || "Software Engineer"}</span>
              </div>
            </div>

            <div>
              <span className="text-[#66716A] font-medium block mb-1">Joining Date</span>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FAFAF7] border border-[#E4E1D3] text-[#1B2420]">
                <Calendar className="w-4 h-4 text-[#9AA39C]" />
                <span>{user?.joiningDate || "March 15, 2023"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
