import React from "react";

export function Card({ children, className = "", style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "var(--surface, #FFFFFF)",
        border: "1px solid var(--border, #E4E1D3)",
        borderRadius: "var(--radius-lg, 16px)",
        ...style,
      }}
      className={`p-5 transition-shadow duration-150 ${onClick ? "cursor-pointer hover:shadow-md" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
