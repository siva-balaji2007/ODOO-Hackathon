import { apiClient } from "./apiClient";

export const MOCK_PAYROLL_OVERVIEW = {
  totalEmployees: 126,
  payrollExceptions: 2,
  pendingReviews: 2,
  totalMonthlyPayout: 5460000,
};

export const MOCK_PAYROLL_ITEMS = [
  {
    employeeId: "EMP1001",
    employeeName: "Arun Kumar",
    department: "Engineering",
    baseSalary: 40000,
    allowance: 8000,
    deductions: 6000,
    netSalary: 42000,
    variance: "0%",
    status: "Normal",
    varianceReason: null,
  },
  {
    employeeId: "EMP1002",
    employeeName: "Priya Sharma",
    department: "Engineering",
    baseSalary: 45000,
    allowance: 10000,
    deductions: 5000,
    netSalary: 50000,
    variance: "+25%",
    previousSalary: 40000,
    currentSalary: 50000,
    status: "Review Required",
    varianceReason: "Salary changed by more than 15% (+25% increase).",
  },
  {
    employeeId: "EMP1003",
    employeeName: "Rahul Verma",
    department: "Design",
    baseSalary: 35000,
    allowance: 7000,
    deductions: 4000,
    netSalary: 38000,
    variance: "0%",
    status: "Normal",
    varianceReason: null,
  },
  {
    employeeId: "EMP1004",
    employeeName: "Karthik Iyer",
    department: "Engineering",
    baseSalary: 42000,
    allowance: 9000,
    deductions: 4000,
    netSalary: 47000,
    variance: "+18%",
    previousSalary: 40000,
    currentSalary: 47000,
    status: "Review Required",
    varianceReason: "Annual promotion increment pending HR review.",
  },
];

export const payrollApi = {
  async getEmployeeSalary(employeeId) {
    try {
      return await apiClient(`/payroll/salary?employeeId=${employeeId}`);
    } catch {
      const item = MOCK_PAYROLL_ITEMS.find((p) => p.employeeId === employeeId);
      return item || MOCK_PAYROLL_ITEMS[0];
    }
  },

  async getPayrollOverview() {
    try {
      return await apiClient("/payroll/overview");
    } catch {
      return {
        overview: MOCK_PAYROLL_OVERVIEW,
        items: MOCK_PAYROLL_ITEMS,
      };
    }
  },

  async reviewVariance(employeeId) {
    try {
      return await apiClient(`/payroll/variance/${employeeId}/review`, {
        method: "PUT",
      });
    } catch {
      const item = MOCK_PAYROLL_ITEMS.find((p) => p.employeeId === employeeId);
      if (item) item.status = "Reviewed";
      return item;
    }
  },
};
