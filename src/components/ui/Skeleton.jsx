import React from "react";

export function Skeleton({ className = "" }) {
  return (
    <div className={`animate-pulse bg-[#E4E1D3]/50 rounded-lg ${className}`} />
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="space-y-3 w-full">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 items-center">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/4" />
          </div>
          <Skeleton className="h-8 w-20 rounded-md" />
        </div>
      ))}
    </div>
  );
}
