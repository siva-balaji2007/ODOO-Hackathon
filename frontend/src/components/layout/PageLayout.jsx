import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { ToastContainer } from "../ui/Toast";

export function PageLayout({ children, title }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-[#0F172A] font-sans antialiased">
      <Sidebar
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={title}
          onMobileMenuToggle={() => setIsMobileOpen(!isMobileOpen)}
        />
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto df-scrollbar max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
}
