import React from "react";

export function FlowBar({ checkIn, checkOut }) {
  const toPct = (t) => {
    if (!t || t === "-") return null;
    const [h, m] = t.split(":").map(Number);
    const mins = h * 60 + m;
    const start = 8 * 60, end = 19 * 60;
    return Math.min(100, Math.max(0, ((mins - start) / (end - start)) * 100));
  };

  const inPct = toPct(checkIn);
  const outPct = toPct(checkOut);

  return (
    <div className="w-full">
      <div className="relative h-2.5 rounded-full bg-gradient-to-r from-[#E7A93B] via-[#24503F] to-[#4C5FA8] opacity-90">
        {inPct !== null && (
          <div
            className="absolute top-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#24503F] shadow-sm transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${inPct}%` }}
            title={`Check-in: ${checkIn}`}
          />
        )}
        {outPct !== null && (
          <div
            className="absolute top-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#BE5238] shadow-sm transform -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${outPct}%` }}
            title={`Check-out: ${checkOut}`}
          />
        )}
      </div>
      <div className="flex justify-between text-[10px] font-mono text-[#9AA39C] mt-1">
        <span>08:00</span>
        <span>13:00</span>
        <span>19:00</span>
      </div>
    </div>
  );
}
