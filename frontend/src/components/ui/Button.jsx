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
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-150 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  
  const variants = {
    primary: "bg-[#24503F] hover:bg-[#143024] text-white shadow-sm rounded-lg",
    secondary: "bg-[#DFEAE3] hover:bg-[#c8ded2] text-[#143024] font-semibold rounded-lg",
    ghost: "bg-transparent hover:bg-black/5 text-[#66716A] hover:text-[#1B2420] rounded-lg",
    danger: "bg-[#BE5238] hover:bg-[#a6432b] text-white shadow-sm rounded-lg",
    outline: "border border-[#E4E1D3] hover:border-[#24503F] text-[#1B2420] bg-white rounded-lg",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs font-semibold gap-1.5",
    md: "px-4 py-2 text-sm font-semibold gap-2",
    lg: "px-5 py-2.5 text-base font-semibold gap-2.5",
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
