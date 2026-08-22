import { apiClient } from "./apiClient";

export const MOCK_EMPLOYEES = [
  { id: "EMP1001", name: "Arun Kumar", dept: "Engineering", position: "Software Engineer", role: "Employee", status: "Present", leaveBalance: 8, salary: 42000, baseSalary: 40000, allowance: 8000, deductions: 6000, checkIn: "09:08", checkOut: "-", email: "arun@dayflow.io", phone: "+91 98765 43210", address: "Bengaluru", varianceFlag: false },
  { id: "EMP1002", name: "Priya Sharma", dept: "Engineering", position: "Senior Engineer", role: "Employee", status: "Present", leaveBalance: 12, salary: 50000, baseSalary: 45000, allowance: 10000, deductions: 5000, checkIn: "08:59", checkOut: "-", email: "priya@dayflow.io", phone: "+91 98123 45678", address: "Bengaluru", varianceFlag: true, varianceReason: "Salary increased by 25%" },
  { id: "EMP1003", name: "Rahul Verma", dept: "Design", position: "UI/UX Designer", role: "Employee", status: "Leave", leaveBalance: 5, salary: 38000, baseSalary: 35000, allowance: 7000, deductions: 4000, checkIn: "-", checkOut: "-", email: "rahul@dayflow.io", phone: "+91 97654 32109", address: "Mumbai", varianceFlag: false },
  { id: "EMP1004", name: "Karthik Iyer", dept: "Engineering", position: "Backend Developer", role: "Employee", status: "Late", leaveBalance: 9, salary: 45000, baseSalary: 40000, allowance: 9000, deductions: 4000, checkIn: "09:27", checkOut: "-", email: "karthik@dayflow.io", phone: "+91 96543 21098", address: "Chennai", varianceFlag: false, anomalyFlag: true, anomalyReason: "3 late check-ins in 5 days" },
  { id: "EMP1005", name: "Meera Nair", dept: "HR", position: "HR Specialist", role: "HR", status: "Present", leaveBalance: 10, salary: 40000, baseSalary: 36000, allowance: 8000, deductions: 4000, checkIn: "08:47", checkOut: "-", email: "meera@dayflow.io", phone: "+91 95432 10987", address: "Kochi", varianceFlag: false },
  { id: "EMP1006", name: "Vikram Das", dept: "Sales", position: "Account Executive", role: "Employee", status: "Absent", leaveBalance: 4, salary: 36000, baseSalary: 32000, allowance: 7000, deductions: 3000, checkIn: "-", checkOut: "-", email: "vikram@dayflow.io", phone: "+91 94321 09876", address: "Delhi", varianceFlag: false },
];

export const employeeApi = {
  async getEmployees() {
    try {
      return await apiClient("/employees");
    } catch {
      return MOCK_EMPLOYEES;
    }
  },

  async getEmployeeById(id) {
    try {
      return await apiClient(`/employees/${id}`);
    } catch {
      return MOCK_EMPLOYEES.find((e) => e.id === id) || MOCK_EMPLOYEES[0];
    }
  },

  async updateProfile(id, profileData) {
    try {
      return await apiClient(`/employees/${id}`, {
        method: "PUT",
        body: profileData,
      });
    } catch {
      const emp = MOCK_EMPLOYEES.find((e) => e.id === id);
      if (emp) Object.assign(emp, profileData);
      return emp || profileData;
    }
  },
};
