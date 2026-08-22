import React, { useEffect } from "react";
import { X } from "lucide-react";

export function Drawer({ isOpen, onClose, title, children }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-[#E4E1D3] shadow-2xl flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E1D3] bg-[#FAFAF7]">
            <h2 className="text-base font-semibold text-[#1B2420]">{title}</h2>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-[#66716A] hover:text-[#1B2420] hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 df-scrollbar">{children}</div>
        </div>
      </div>
    </div>
  );
}
