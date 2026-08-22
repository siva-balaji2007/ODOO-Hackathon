import React, { useState, useEffect } from "react";
import { Wallet, ShieldAlert, Lock, CheckCircle2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { payrollApi } from "../../services/payrollApi";
import { formatCurrency } from "../../utils/formatters";

export function EmployeeSalary() {
  const { user } = useAuth();
  const [salaryData, setSalaryData] = useState({
    baseSalary: 40000,
    allowance: 8000,
    deductions: 6000,
    netSalary: 42000,
  });

  useEffect(() => {
    async function loadSalary() {
      const data = await payrollApi.getEmployeeSalary(user?.id);
      if (data) setSalaryData(data);
    }
    loadSalary();
  }, [user]);

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Compensation & Salary</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          Read-only view of your current month breakdown and net payout
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-[#E4E1D3] p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-[#E4E1D3] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#DFEAE3] text-[#24503F] flex items-center justify-center font-bold">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1B2420]">Monthly Compensation</h3>
              <p className="text-xs text-[#66716A]">Employee ID: {user?.id || "EMP1001"}</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FAFAF7] text-[#66716A] border border-[#E4E1D3]">
            <Lock className="w-3.5 h-3.5" /> Read-Only View
          </span>
        </div>

        {/* Salary Breakdown Items */}
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm py-2">
            <span className="text-[#66716A] font-medium">Base Salary</span>
            <span className="font-semibold text-[#1B2420]">
              {formatCurrency(salaryData.baseSalary)}
            </span>
          </div>

          <div className="flex justify-between items-center text-sm py-2">
            <span className="text-[#66716A] font-medium">Allowances (HRA & Flexible)</span>
            <span className="font-semibold text-[#3E8368]">
              + {formatCurrency(salaryData.allowance)}
            </span>
          </div>

          <div className="flex justify-between items-center text-sm py-2">
            <span className="text-[#66716A] font-medium">Deductions (Tax & PF)</span>
            <span className="font-semibold text-[#BE5238]">
              - {formatCurrency(salaryData.deductions)}
            </span>
          </div>

          <div className="pt-4 border-t border-[#E4E1D3] flex justify-between items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#66716A] block">
                NET SALARY PAYOUT
              </span>
              <span className="text-xs text-[#9AA39C]">Credited on last working day</span>
            </div>
            <span className="text-3xl font-extrabold text-[#24503F]">
              {formatCurrency(salaryData.netSalary)}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E4E1D3] text-xs text-[#66716A] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#3E8368] shrink-0" />
          <span>
            Salary processing is verified and locked by HR Operations. For tax queries, contact HR.
          </span>
        </div>
      </div>
    </div>
  );
}
