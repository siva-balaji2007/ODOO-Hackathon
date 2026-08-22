import React, { useState, useEffect } from "react";
import { DollarSign, AlertTriangle, CheckCircle2, XCircle, RefreshCw, ArrowUpRight, ShieldCheck, Wallet } from "lucide-react";
import { payrollApi } from "../../services/payrollApi";
import { formatCurrency } from "../../utils/formatters";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { SummaryKpiCard } from "../../components/cards/SummaryKpiCard";
import { useNotification } from "../../context/NotificationContext";

export function HrPayroll() {
  const { addToast } = useNotification();
  const [summary, setSummary] = useState(null);
  const [flags, setFlags] = useState([]);
  const [roster, setRoster] = useState([]);
  const [loading, setLoading] = useState(false);

  async function loadPayrollData() {
    setLoading(true);
    try {
      const [sumData, flagData, rosterData] = await Promise.allSettled([
        payrollApi.getPayrollSummary(),
        payrollApi.getVarianceFlags(),
        payrollApi.getPayrollRoster(),
      ]);

      if (sumData.status === "fulfilled" && sumData.value) setSummary(sumData.value);
      if (flagData.status === "fulfilled" && flagData.value) setFlags(flagData.value);
      if (rosterData.status === "fulfilled" && rosterData.value) setRoster(rosterData.value);
    } catch (err) {
      console.error("Error loading payroll data", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPayrollData();
  }, []);

  const handleApproveVariance = async (flagId, payrollId) => {
    try {
      await payrollApi.approvePayroll(payrollId || flagId);
      addToast("Salary adjustment approved and confirmed.", "success");
      setFlags((prev) => prev.filter((f) => f.id !== flagId));
      loadPayrollData();
    } catch (err) {
      addToast(err.message || "Failed to approve payroll variance.", "error");
    }
  };

  const handleRejectVariance = async (flagId, payrollId) => {
    try {
      await payrollApi.rejectPayroll(payrollId || flagId);
      addToast("Salary adjustment rejected and reverted.", "info");
      setFlags((prev) => prev.filter((f) => f.id !== flagId));
      loadPayrollData();
    } catch (err) {
      addToast(err.message || "Failed to reject payroll variance.", "error");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E4E1D3] pb-4">
        <div>
          <h1 className="text-xl font-bold text-[#1B2420]">Payroll Operations & Variance Queue</h1>
          <p className="text-xs text-[#66716A] mt-0.5">
            Safe compensation adjustments, automated variance audits, and monthly disbursement review.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={loadPayrollData}
          loading={loading}
          className="text-xs"
        >
          <RefreshCw className="w-3.5 h-3.5 mr-1" /> Refresh
        </Button>
      </div>

      {/* Payroll KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryKpiCard
          title="TOTAL MONTHLY DISBURSEMENT"
          value={formatCurrency(summary?.totalMonthlyPayout || 5670000)}
          subtitle="Monthly net payroll"
          icon={Wallet}
          color="default"
        />
        <SummaryKpiCard
          title="PAYROLL ROSTER"
          value={summary?.totalEmployeesWithPayroll || "126"}
          subtitle="Salaried employees"
          icon={DollarSign}
          color="info"
        />
        <SummaryKpiCard
          title="VARIANCE AUDITS PENDING"
          value={flags.length}
          subtitle="Changes exceeding 15%"
          icon={AlertTriangle}
          color="danger"
        />
        <SummaryKpiCard
          title="AVERAGE MONTHLY SALARY"
          value={formatCurrency(summary?.averageSalary || 45000)}
          subtitle="Across all departments"
          icon={ShieldCheck}
          color="success"
        />
      </div>

      {/* PAYROLL VARIANCE AUDIT QUEUE (SIGNATURE FEATURE) */}
      {flags.length > 0 && (
        <div className="p-6 rounded-3xl bg-white border border-[#BE5238]/30 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-[#F6E0D7] text-[#BE5238]">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-[#1B2420]">
                  Mandatory Salary Variance Reviews ({flags.length})
                </h2>
                <p className="text-[11px] text-[#66716A]">
                  Compensation adjustments exceeding the 15% threshold require explicit HR authorization before disbursement.
                </p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#F6E0D7] text-[#BE5238] border border-[#BE5238]/40">
              AUDIT REQUIRED
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {flags.map((flag) => (
              <div
                key={flag.id}
                className="p-5 rounded-2xl bg-[#FAFAF7] border border-[#E4E1D3] space-y-3 hover:border-[#BE5238]/40 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#1B2420]">{flag.employeeName}</h3>
                    <span className="text-[10px] text-[#66716A] font-mono">{flag.employeeId} • {flag.department}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#F6E0D7] text-[#BE5238] border border-[#BE5238]/30">
                    +{flag.variancePercentage}% CHANGE
                  </span>
                </div>

                <div className="p-3 bg-white rounded-xl border border-[#E4E1D3] flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="text-[10px] text-[#66716A] block font-sans">Previous Salary</span>
                    <span className="font-semibold text-[#1B2420]">{formatCurrency(flag.previousNetSalary)}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#BE5238]" />
                  <div>
                    <span className="text-[10px] text-[#66716A] block font-sans">Proposed Salary</span>
                    <span className="font-bold text-[#BE5238]">{formatCurrency(flag.proposedNetSalary)}</span>
                  </div>
                </div>

                <p className="text-[11px] text-[#66716A] italic">
                  "{flag.varianceReason}"
                </p>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E4E1D3]">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRejectVariance(flag.id, flag.payrollId)}
                    className="text-xs text-[#BE5238] hover:bg-[#F6E0D7]"
                  >
                    Reject & Revert
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleApproveVariance(flag.id, flag.payrollId)}
                    className="text-xs font-bold"
                  >
                    Authorize Salary Revision
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Workforce Payroll Roster Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#E4E1D3] flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B2420]">
            Organization Payroll Roster
          </h3>
          <span className="text-xs text-[#66716A]">{roster.length} Records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Employee</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3">Base Salary</th>
                <th className="px-6 py-3">Allowances</th>
                <th className="px-6 py-3">Deductions</th>
                <th className="px-6 py-3">Net Payout</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60">
              {roster.map((p) => (
                <tr key={p.id || p.employeeId} className="hover:bg-[#FAFAF7] transition-colors">
                  <td className="px-6 py-4 font-bold text-[#1B2420]">
                    <div>{p.employeeName || p.employeeId}</div>
                    <span className="text-[10px] text-[#9AA39C] font-mono font-normal">{p.employeeId}</span>
                  </td>
                  <td className="px-6 py-4 text-[#66716A]">{p.department || "Engineering"}</td>
                  <td className="px-6 py-4 font-mono text-[#1B2420]">{formatCurrency(p.baseSalary)}</td>
                  <td className="px-6 py-4 font-mono text-[#3E8368]">+{formatCurrency(p.allowance)}</td>
                  <td className="px-6 py-4 font-mono text-[#BE5238]">-{formatCurrency(p.deductions)}</td>
                  <td className="px-6 py-4 font-mono font-bold text-[#24503F]">{formatCurrency(p.netSalary)}</td>
                  <td className="px-6 py-4">
                    <Badge status={p.status}>{p.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
