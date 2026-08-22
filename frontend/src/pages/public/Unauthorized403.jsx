import React from "react";
import { ShieldX, ArrowLeft, Home } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../context/AuthContext";

export function Unauthorized403({ onNavigateHome }) {
  const { user, role } = useAuth();

  return (
    <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E4E1D3] p-8 text-center shadow-xl">
        <div className="w-14 h-14 rounded-2xl bg-[#F6E0D7] text-[#BE5238] flex items-center justify-center mx-auto mb-5 shadow-inner">
          <ShieldX className="w-7 h-7" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-[#BE5238] bg-[#F6E0D7] px-3 py-1 rounded-full border border-[#BE5238]/30">
          HTTP 403 — ACCESS RESTRICTED
        </span>

        <h1 className="text-2xl font-extrabold text-[#1B2420] mt-3">
          Unauthorized Access
        </h1>

        <p className="text-xs text-[#66716A] mt-2 leading-relaxed">
          Your current account role (<strong>{role}</strong>) does not have authorization to view this HR / Administrator control area.
        </p>

        <div className="mt-8 pt-6 border-t border-[#E4E1D3] flex flex-col gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={onNavigateHome}
            className="w-full font-bold"
          >
            <Home className="w-4 h-4 mr-1.5" /> Back to My Portal
          </Button>
        </div>
      </div>
    </div>
  );
}
