import React from "react";
import { FileQuestion, Home } from "lucide-react";
import { Button } from "../../components/ui/Button";

export function NotFound404({ onNavigateHome }) {
  return (
    <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E4E1D3] p-8 text-center shadow-xl">
        <div className="w-14 h-14 rounded-2xl bg-[#DFEAE3] text-[#24503F] flex items-center justify-center mx-auto mb-5 shadow-inner">
          <FileQuestion className="w-7 h-7" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-[#24503F] bg-[#DFEAE3] px-3 py-1 rounded-full border border-[#24503F]/20">
          HTTP 404 — NOT FOUND
        </span>

        <h1 className="text-2xl font-extrabold text-[#1B2420] mt-3">
          Page Does Not Exist
        </h1>

        <p className="text-xs text-[#66716A] mt-2 leading-relaxed">
          The requested page route could not be located in your DAYFLOW workspace.
        </p>

        <div className="mt-8 pt-6 border-t border-[#E4E1D3]">
          <Button
            variant="primary"
            size="md"
            onClick={onNavigateHome}
            className="w-full font-bold"
          >
            <Home className="w-4 h-4 mr-1.5" /> Back to Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
