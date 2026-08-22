import React from "react";
import { useNotification } from "../../context/NotificationContext";
import { CheckCircle2, AlertCircle, Info, XCircle, X } from "lucide-react";

export function ToastContainer() {
  const { toasts, removeToast } = useNotification();

  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-[#3E8368]" />,
          error: <XCircle className="w-5 h-5 text-[#BE5238]" />,
          warning: <AlertCircle className="w-5 h-5 text-[#D97706]" />,
          info: <Info className="w-5 h-5 text-[#1D4ED8]" />,
        };

        const bgColors = {
          success: "border-l-4 border-l-[#3E8368] bg-white",
          error: "border-l-4 border-l-[#BE5238] bg-white",
          warning: "border-l-4 border-l-[#D97706] bg-white",
          info: "border-l-4 border-l-[#1D4ED8] bg-white",
        };

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl border border-[#E4E1D3] shadow-lg ${bgColors[toast.type] || bgColors.info} animate-fade-in`}
          >
            <div className="flex items-center gap-3">
              {icons[toast.type] || icons.info}
              <span className="text-sm font-medium text-[#1B2420]">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#9AA39C] hover:text-[#1B2420] p-1 rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
