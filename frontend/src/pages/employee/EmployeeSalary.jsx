import React, { useState, useEffect } from "react";
import { Wallet, DollarSign, ArrowUpRight, CheckCircle2, ShieldCheck, RefreshCw, FileText } from "lucide-react";
import { payrollApi } from "../../services/payrollApi";
import { formatCurrency } from "../../utils/formatters";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";

export function EmployeeSalary() {
  const [payroll, setPayroll] = useState(null);
  const [loading, setLoading] = useState(false);

  async function loadData() {
    setLoading(true);
    try {
      const data = await payrollApi.getOwnPayroll();
      if (data) setPayroll(data);
    } catch (err) {
      console.error("Salary load error", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#1B2420]">Compensation & Monthly Salary</h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Your monthly salary breakdown, allowances, deductions, and payout history.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadData}
          loading={loading}
          className="text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
        </Button>
      </div>

      {/* Main Net Salary Hero Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#24503F] to-[#143024] text-white shadow-lg space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-white/15">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#9BE1C3]">
              MONTHLY NET COMPENSATION
            </span>
            <div className="text-4xl sm:text-5xl font-black font-mono mt-1">
              {formatCurrency(payroll?.netSalary || 45000)}
            </div>
            <span className="text-xs text-white/70">
              Disbursement cycle: Monthly • Currency: INR (₹)
            </span>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            <span className="text-xs text-white/60">Profile Status</span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#DFEAE3] text-[#24503F]">
              {payroll?.status || "APPROVED"}
            </span>
          </div>
        </div>

        {/* Breakdown Items */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
            <span className="text-xs text-white/70 block">Base Salary</span>
            <span className="text-xl font-bold font-mono text-white mt-0.5 block">
              {formatCurrency(payroll?.baseSalary || 42000)}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
            <span className="text-xs text-white/70 block">Monthly Allowances</span>
            <span className="text-xl font-bold font-mono text-[#9BE1C3] mt-0.5 block">
              +{formatCurrency(payroll?.allowance || 8000)}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
            <span className="text-xs text-white/70 block">Standard Deductions (PF/Tax)</span>
            <span className="text-xl font-bold font-mono text-[#FCA5A5] mt-0.5 block">
              -{formatCurrency(payroll?.deductions || 5000)}
            </span>
          </div>
        </div>
      </div>

      {/* Pay Statement History */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#E4E1D3] flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#1B2420]">
            Salary Statement History
          </h2>
          <span className="text-xs text-[#66716A]">Fiscal Year 2026</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Pay Period</th>
                <th className="px-6 py-3">Base</th>
                <th className="px-6 py-3">Allowances</th>
                <th className="px-6 py-3">Deductions</th>
                <th className="px-6 py-3">Net Disbursed</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60">
              <tr className="hover:bg-[#FAFAF7] transition-colors">
                <td className="px-6 py-4 font-bold text-[#1B2420]">August 2026</td>
                <td className="px-6 py-4 font-mono">{formatCurrency(payroll?.baseSalary || 42000)}</td>
                <td className="px-6 py-4 font-mono text-[#3E8368]">+{formatCurrency(payroll?.allowance || 8000)}</td>
                <td className="px-6 py-4 font-mono text-[#BE5238]">-{formatCurrency(payroll?.deductions || 5000)}</td>
                <td className="px-6 py-4 font-mono font-bold text-[#24503F]">{formatCurrency(payroll?.netSalary || 45000)}</td>
                <td className="px-6 py-4"><Badge status="APPROVED">PROCESSED</Badge></td>
              </tr>
              <tr className="hover:bg-[#FAFAF7] transition-colors">
                <td className="px-6 py-4 font-bold text-[#1B2420]">July 2026</td>
                <td className="px-6 py-4 font-mono">{formatCurrency(42000)}</td>
                <td className="px-6 py-4 font-mono text-[#3E8368]">+{formatCurrency(8000)}</td>
                <td className="px-6 py-4 font-mono text-[#BE5238]">-{formatCurrency(5000)}</td>
                <td className="px-6 py-4 font-mono font-bold text-[#24503F]">{formatCurrency(45000)}</td>
                <td className="px-6 py-4"><Badge status="APPROVED">PROCESSED</Badge></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
