import { apiClient } from "./apiClient";

export const MOCK_USERS = {
  employee: {
    id: "EMP1001",
    name: "Arun Kumar",
    email: "arun@dayflow.io",
    role: "Employee",
    dept: "Engineering",
    position: "Software Engineer",
    phone: "+91 98765 43210",
    address: "Bengaluru, Karnataka",
    joiningDate: "2023-03-15",
    token: "mock-jwt-token-emp-1001",
  },
  hr: {
    id: "HR2001",
    name: "Priya Sharma",
    email: "priya@dayflow.io",
    role: "HR",
    dept: "Human Resources",
    position: "HR Manager",
    phone: "+91 98123 45678",
    address: "Bengaluru, Karnataka",
    joiningDate: "2021-06-01",
    token: "mock-jwt-token-hr-2001",
  },
};

export const authApi = {
  async login(email, password) {
    try {
      const data = await apiClient("/auth/login", {
        method: "POST",
        body: { email, password },
      });
      return data;
    } catch {
      // Mock Fallback for Demo
      const user = email.toLowerCase().includes("hr") ? MOCK_USERS.hr : MOCK_USERS.employee;
      localStorage.setItem("dayflow_jwt", user.token);
      return { user, token: user.token };
    }
  },

  async register(employeeId, email, password, role) {
    try {
      const data = await apiClient("/auth/register", {
        method: "POST",
        body: { employeeId, email, password, role },
      });
      return data;
    } catch {
      const user = {
        id: employeeId || "EMP" + Math.floor(1000 + Math.random() * 9000),
        name: email.split("@")[0].replace(".", " "),
        email,
        role: role || "Employee",
        dept: "Engineering",
        position: role === "HR" ? "HR Officer" : "Software Engineer",
        token: "mock-jwt-registered-user",
      };
      localStorage.setItem("dayflow_jwt", user.token);
      return { user, token: user.token };
    }
  },

  async getCurrentUser() {
    try {
      return await apiClient("/auth/me");
    } catch {
      const token = localStorage.getItem("dayflow_jwt");
      if (token && token.includes("hr")) return MOCK_USERS.hr;
      return MOCK_USERS.employee;
    }
  },

  logout() {
    localStorage.removeItem("dayflow_jwt");
  },
};
