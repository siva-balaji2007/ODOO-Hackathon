import React, { useState, useEffect } from "react";
import { DollarSign, AlertTriangle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { payrollApi } from "../../services/payrollApi";
import { formatCurrency } from "../../utils/formatters";
import { Badge } from "../../components/ui/Badge";
import { Drawer } from "../../components/ui/Drawer";
import { Button } from "../../components/ui/Button";
import { useNotification } from "../../context/NotificationContext";

export function HrPayroll() {
  const [overview, setOverview] = useState({ totalEmployees: 126, payrollExceptions: 2, pendingReviews: 2 });
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const { addToast } = useNotification();

  useEffect(() => {
    async function loadPayroll() {
      const data = await payrollApi.getPayrollOverview();
      if (data) {
        setOverview(data.overview);
        setItems(data.items);
      }
    }
    loadPayroll();
  }, []);

  const handleMarkReviewed = async (employeeId) => {
    await payrollApi.reviewVariance(employeeId);
    setItems((prev) =>
      prev.map((i) => (i.employeeId === employeeId ? { ...i, status: "Reviewed" } : i))
    );
    addToast("Payroll variance marked as reviewed.", "success");
    setSelectedItem(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[#1B2420]">Payroll Control & Salary Variance</h2>
        <p className="text-xs text-[#66716A] mt-0.5">
          Review compensation packages and flag anomalous salary variance changes
        </p>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold block">TOTAL EMPLOYEES</span>
          <span className="text-2xl font-bold text-[#1B2420] mt-1 block">{overview.totalEmployees}</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold block">PAYROLL EXCEPTIONS</span>
          <span className="text-2xl font-bold text-[#BE5238] mt-1 block">{overview.payrollExceptions}</span>
          <span className="text-[10px] text-[#BE5238] font-semibold block mt-0.5">Flagged for HR review</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#E4E1D3]">
          <span className="text-xs text-[#66716A] font-semibold block">PENDING REVIEWS</span>
          <span className="text-2xl font-bold text-[#D97706] mt-1 block">{overview.pendingReviews}</span>
        </div>
      </div>

      {/* Payroll Table */}
      <div className="bg-white rounded-2xl border border-[#E4E1D3] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4E1D3] bg-[#FAFAF7] text-[11px] font-bold text-[#9AA39C] uppercase tracking-wider">
                <th className="px-6 py-3">Employee</th>
                <th className="px-6 py-3">Base</th>
                <th className="px-6 py-3">Allowance</th>
                <th className="px-6 py-3">Deductions</th>
                <th className="px-6 py-3">Net Payout</th>
                <th className="px-6 py-3">Variance</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E1D3]/60 text-xs">
              {items.map((item) => (
                <tr
                  key={item.employeeId}
                  onClick={() => setSelectedItem(item)}
                  className="hover:bg-[#FAFAF7] transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <span className="font-bold text-[#1B2420] block">{item.employeeName}</span>
                    <span className="text-[10px] text-[#9AA39C] font-mono">{item.department}</span>
                  </td>
                  <td className="px-6 py-4 font-mono text-[#66716A]">{formatCurrency(item.baseSalary)}</td>
                  <td className="px-6 py-4 font-mono text-[#3E8368]">+{formatCurrency(item.allowance)}</td>
                  <td className="px-6 py-4 font-mono text-[#BE5238]">-{formatCurrency(item.deductions)}</td>
                  <td className="px-6 py-4 font-mono font-bold text-[#1B2420]">{formatCurrency(item.netSalary)}</td>
                  <td className="px-6 py-4">
                    {item.variance !== "0%" ? (
                      <span className="inline-flex items-center gap-1 font-bold text-[#BE5238] bg-[#F6E0D7] px-2.5 py-1 rounded-full text-xs">
                        <ArrowUpRight className="w-3.5 h-3.5" /> {item.variance}
                      </span>
                    ) : (
                      <span className="text-[#9AA39C] font-mono">0%</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Badge status={item.status}>{item.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salary Change Detail Drawer */}
      <Drawer
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title="Salary Variance Review"
      >
        {selectedItem && (
          <div className="space-y-6">
            <div>
              <h4 className="text-base font-bold text-[#1B2420]">{selectedItem.employeeName}</h4>
              <p className="text-xs text-[#66716A]">Department: {selectedItem.department}</p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAFAF7] border border-[#E4E1D3] space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#BE5238] block">
                SALARY VARIANCE FLAG
              </span>

              <div className="flex items-center justify-between text-xs py-2 border-b border-[#E4E1D3]">
                <span className="text-[#66716A]">Previous Salary</span>
                <span className="font-semibold text-[#1B2420]">
                  {formatCurrency(selectedItem.previousSalary || 40000)}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs py-2 border-b border-[#E4E1D3]">
                <span className="text-[#66716A]">Current Proposed Salary</span>
                <span className="font-bold text-[#BE5238]">
                  {formatCurrency(selectedItem.currentSalary || selectedItem.netSalary)}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs py-1">
                <span className="text-[#66716A]">Calculated Change</span>
                <span className="font-bold text-[#BE5238]">{selectedItem.variance}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F6E0D7] text-xs text-[#BE5238] font-semibold space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <AlertTriangle className="w-4 h-4" /> Operational Alert
              </div>
              <p className="text-[#1B2420]">
                {selectedItem.varianceReason || "Salary changed by more than 15%."}
              </p>
            </div>

            {selectedItem.status !== "Reviewed" ? (
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => handleMarkReviewed(selectedItem.employeeId)}
              >
                <CheckCircle2 className="w-4 h-4 mr-1.5" /> Mark Variance Reviewed
              </Button>
            ) : (
              <div className="p-3 rounded-xl bg-[#DEEEE4] text-[#3E8368] text-center text-xs font-bold flex items-center justify-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Reviewed by HR
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
}
