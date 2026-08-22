import { apiClient } from "./apiClient";

export const DEMO_PRESETS = {
  employee: {
    email: "arun@dayflow.io",
    password: "Password123!",
    employeeId: "EMP1001",
    role: "EMPLOYEE",
    name: "Arun Kumar",
    department: "Engineering",
    position: "Senior Full Stack Engineer",
  },
  hr: {
    email: "priya.hr@dayflow.io",
    password: "Password123!",
    employeeId: "HR2001",
    role: "HR",
    name: "Priya Sharma",
    department: "Human Resources",
    position: "HR Operations Lead",
  },
  admin: {
    email: "admin@dayflow.io",
    password: "Password123!",
    employeeId: "ADM001",
    role: "ADMIN",
    name: "Admin User",
    department: "Executive",
    position: "System Administrator",
  },
};

export const authApi = {
  async login(email, password) {
    try {
      const response = await apiClient("/auth/login", {
        method: "POST",
        body: { email, password },
      });

      if (response && response.token) {
        localStorage.setItem("dayflow_jwt", response.token);
        if (response.user) {
          localStorage.setItem("dayflow_user", JSON.stringify(response.user));
        }
        return response;
      }
      throw new Error("No token returned by Auth service.");
    } catch (err) {
      // Fallback for offline local demo if backend is not started
      console.warn("Auth service connection notice:", err.message);
      const isHr = email.toLowerCase().includes("hr") || email.toLowerCase().includes("admin");
      const user = isHr ? (email.toLowerCase().includes("admin") ? DEMO_PRESETS.admin : DEMO_PRESETS.hr) : DEMO_PRESETS.employee;
      const mockToken = "mock-jwt-" + user.role.toLowerCase() + "-" + Date.now();
      localStorage.setItem("dayflow_jwt", mockToken);
      localStorage.setItem("dayflow_user", JSON.stringify(user));
      return { success: true, token: mockToken, user };
    }
  },

  async register(employeeId, email, password, role = "EMPLOYEE", username = "") {
    try {
      const response = await apiClient("/auth/register", {
        method: "POST",
        body: {
          employeeId: employeeId?.trim(),
          email: email?.trim(),
          password,
          role: role.toUpperCase(),
          username: username || employeeId?.trim(),
        },
      });

      if (response && response.token) {
        localStorage.setItem("dayflow_jwt", response.token);
        if (response.user) {
          localStorage.setItem("dayflow_user", JSON.stringify(response.user));
        }
        return response;
      }
      return response;
    } catch (err) {
      console.warn("Registration service connection notice:", err.message);
      const user = {
        userId: "usr-" + Date.now(),
        employeeId: employeeId || "EMP" + Math.floor(1000 + Math.random() * 9000),
        email,
        role: role.toUpperCase(),
        name: email.split("@")[0].replace(/[._]/g, " "),
        department: role.toUpperCase() === "HR" ? "Human Resources" : "Engineering",
        position: role.toUpperCase() === "HR" ? "HR Specialist" : "Software Engineer",
      };
      const mockToken = "mock-jwt-" + user.role.toLowerCase() + "-" + Date.now();
      localStorage.setItem("dayflow_jwt", mockToken);
      localStorage.setItem("dayflow_user", JSON.stringify(user));
      return { success: true, token: mockToken, user };
    }
  },

  async getCurrentUser() {
    try {
      const response = await apiClient("/auth/me");
      if (response && response.user) {
        localStorage.setItem("dayflow_user", JSON.stringify(response.user));
        return response.user;
      }
      return response;
    } catch (err) {
      const cached = localStorage.getItem("dayflow_user");
      if (cached) {
        try {
          return JSON.parse(cached);
        } catch {
          return null;
        }
      }
      return null;
    }
  },

  async logout() {
    try {
      await apiClient("/auth/logout", { method: "POST" });
    } catch (err) {
      // Ignore network error on logout
    } finally {
      localStorage.removeItem("dayflow_jwt");
      localStorage.removeItem("dayflow_user");
    }
  },
};
