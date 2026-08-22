import { apiClient } from "./apiClient";

export const MOCK_OWN_PAYROLL = {
  id: 101,
  employeeId: "EMP1001",
  baseSalary: 42000,
  allowance: 8000,
  deductions: 5000,
  netSalary: 45000,
  status: "APPROVED",
  currency: "INR",
  effectiveDate: "2026-08-01",
  variancePercentage: 0.0,
  previousNetSalary: 45000,
};

export const MOCK_PAYROLL_SUMMARY = {
  totalEmployeesWithPayroll: 126,
  totalMonthlyPayout: 5670000,
  pendingReviewCount: 2,
  averageSalary: 45000,
  totalDeductions: 630000,
  totalAllowances: 1008000,
};

export const MOCK_PAYROLL_FLAGS = [
  {
    id: 1,
    payrollId: 102,
    employeeId: "EMP1002",
    employeeName: "Priya Sharma",
    department: "Engineering",
    previousNetSalary: 40000,
    proposedNetSalary: 50000,
    variancePercentage: 25.0,
    varianceReason: "Promotion to Lead Architect (+25% increase exceeds 15% automatic audit threshold).",
    status: "PENDING_REVIEW",
    flaggedAt: "2026-08-22T08:00:00",
  },
  {
    id: 2,
    payrollId: 104,
    employeeId: "EMP1004",
    employeeName: "Karthik Iyer",
    department: "Engineering",
    previousNetSalary: 40000,
    proposedNetSalary: 47200,
    variancePercentage: 18.0,
    varianceReason: "Performance bonus addition (+18% increase).",
    status: "PENDING_REVIEW",
    flaggedAt: "2026-08-22T08:30:00",
  },
];

export const MOCK_PAYROLL_ROSTER = [
  { id: 101, employeeId: "EMP1001", employeeName: "Arun Kumar", department: "Engineering", baseSalary: 42000, allowance: 8000, deductions: 5000, netSalary: 45000, status: "APPROVED", variancePercentage: 0 },
  { id: 102, employeeId: "EMP1002", employeeName: "Priya Sharma", department: "Engineering", baseSalary: 45000, allowance: 10000, deductions: 5000, netSalary: 50000, status: "PENDING_REVIEW", variancePercentage: 25.0 },
  { id: 103, employeeId: "EMP1003", employeeName: "Rahul Verma", department: "Design", baseSalary: 35000, allowance: 7000, deductions: 4000, netSalary: 38000, status: "APPROVED", variancePercentage: 0 },
  { id: 104, employeeId: "EMP1004", employeeName: "Karthik Iyer", department: "Engineering", baseSalary: 42000, allowance: 9200, deductions: 4000, netSalary: 47200, status: "PENDING_REVIEW", variancePercentage: 18.0 },
  { id: 105, employeeId: "EMP1005", employeeName: "Meera Nair", department: "Human Resources", baseSalary: 38000, allowance: 7000, deductions: 4000, netSalary: 41000, status: "APPROVED", variancePercentage: 0 },
  { id: 106, employeeId: "EMP1006", employeeName: "Suresh Raina", department: "Sales", baseSalary: 40000, allowance: 8000, deductions: 4000, netSalary: 44000, status: "APPROVED", variancePercentage: 0 },
];

export const payrollApi = {
  async getOwnPayroll() {
    try {
      const res = await apiClient("/payroll/me");
      return res || MOCK_OWN_PAYROLL;
    } catch (err) {
      return MOCK_OWN_PAYROLL;
    }
  },

  async getPayrollByEmployeeId(employeeId) {
    try {
      const res = await apiClient(`/payroll/employee/${employeeId}`);
      return res || MOCK_OWN_PAYROLL;
    } catch (err) {
      const found = MOCK_PAYROLL_ROSTER.find((p) => p.employeeId === employeeId);
      return found || MOCK_OWN_PAYROLL;
    }
  },

  async getPayrollSummary() {
    try {
      const res = await apiClient("/payroll/summary");
      return res || MOCK_PAYROLL_SUMMARY;
    } catch (err) {
      return MOCK_PAYROLL_SUMMARY;
    }
  },

  async getVarianceFlags() {
    try {
      const res = await apiClient("/payroll/flags");
      return res?.flags || MOCK_PAYROLL_FLAGS;
    } catch (err) {
      return MOCK_PAYROLL_FLAGS;
    }
  },

  async approvePayroll(id) {
    try {
      const res = await apiClient(`/payroll/${id}/approve`, { method: "PUT" });
      return res?.payroll || res;
    } catch (err) {
      const foundFlag = MOCK_PAYROLL_FLAGS.find((f) => f.id === id || f.payrollId === id);
      if (foundFlag) foundFlag.status = "APPROVED";
      const foundRoster = MOCK_PAYROLL_ROSTER.find((r) => r.id === id);
      if (foundRoster) foundRoster.status = "APPROVED";
      return foundFlag || { success: true };
    }
  },

  async rejectPayroll(id) {
    try {
      const res = await apiClient(`/payroll/${id}/reject`, { method: "PUT" });
      return res?.payroll || res;
    } catch (err) {
      const foundFlag = MOCK_PAYROLL_FLAGS.find((f) => f.id === id || f.payrollId === id);
      if (foundFlag) foundFlag.status = "REJECTED";
      const foundRoster = MOCK_PAYROLL_ROSTER.find((r) => r.id === id);
      if (foundRoster) foundRoster.status = "REJECTED";
      return foundFlag || { success: true };
    }
  },

  async getPayrollRoster() {
    return MOCK_PAYROLL_ROSTER;
  },
};
