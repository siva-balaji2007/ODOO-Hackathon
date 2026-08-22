import React from "react";

export function Button({
  children,
  variant = "primary", // primary, secondary, ghost, danger, outline
  size = "md", // sm, md, lg
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  onClick,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-200 ease-out focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98]";
  
  const variants = {
    primary: "bg-gradient-to-r from-[#24503F] to-[#3E8368] hover:from-[#1b3d30] hover:to-[#2e644f] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 rounded-xl border border-[#3E8368]/30",
    secondary: "bg-[#DFEAE3] hover:bg-[#c8ded2] text-[#143024] font-bold rounded-xl shadow-xs hover:shadow-md hover:-translate-y-0.5",
    ghost: "bg-transparent hover:bg-black/5 text-[#66716A] hover:text-[#1B2420] rounded-xl hover:-translate-y-0.5",
    danger: "bg-gradient-to-r from-[#BE5238] to-[#d96549] hover:from-[#a6432b] hover:to-[#be5238] text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 rounded-xl",
    outline: "border border-[#E4E1D3] hover:border-[#24503F] text-[#1B2420] bg-white hover:bg-[#FAFAF7] rounded-xl shadow-2xs hover:shadow-md hover:-translate-y-0.5",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4.5 py-2.5 text-xs sm:text-sm gap-2",
    lg: "px-6 py-3.5 text-sm sm:text-base gap-2.5",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
}
