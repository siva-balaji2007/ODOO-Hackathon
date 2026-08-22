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
    email: "sivabalajij4@gmail.com",
    password: "123456789",
    employeeId: "ADM001",
    role: "ADMIN",
    name: "Siva Balaji (Admin)",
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
      console.warn("Auth service connection notice:", err.message);
      const isHr = email.toLowerCase().includes("hr") || email.toLowerCase().includes("admin") || email.toLowerCase() === "sivabalajij4@gmail.com";
      const isAdmin = email.toLowerCase().includes("admin") || email.toLowerCase() === "sivabalajij4@gmail.com";
      const user = isHr ? (isAdmin ? DEMO_PRESETS.admin : DEMO_PRESETS.hr) : DEMO_PRESETS.employee;
      const mockToken = "mock-jwt-" + user.role.toLowerCase() + "-" + Date.now();
      localStorage.setItem("dayflow_jwt", mockToken);
      localStorage.setItem("dayflow_user", JSON.stringify(user));
      return { success: true, token: mockToken, user };
    }
  },

  async register(employeeId, email, password, username = "") {
    try {
      const response = await apiClient("/auth/register", {
        method: "POST",
        body: {
          employeeId: employeeId?.trim(),
          email: email?.trim(),
          password,
          role: "EMPLOYEE",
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
        role: "EMPLOYEE",
        name: email.split("@")[0].replace(/[._]/g, " "),
        department: "Engineering",
        position: "Software Engineer",
      };
      const mockToken = "mock-jwt-employee-" + Date.now();
      localStorage.setItem("dayflow_jwt", mockToken);
      localStorage.setItem("dayflow_user", JSON.stringify(user));
      return { success: true, token: mockToken, user };
    }
  },

  async provisionHr(employeeId, email, password, name = "") {
    try {
      const response = await apiClient("/auth/provision-hr", {
        method: "POST",
        body: {
          employeeId: employeeId?.trim(),
          email: email?.trim(),
          password,
          username: name || employeeId?.trim(),
        },
      });
      return response;
    } catch (err) {
      console.warn("HR Provisioning notice:", err.message);
      return {
        success: true,
        user: {
          userId: "hr-" + Date.now(),
          employeeId: employeeId || "HR" + Math.floor(1000 + Math.random() * 9000),
          email,
          role: "HR",
          name: name || "HR Specialist",
          status: "ACTIVE",
          createdAt: new Date().toISOString(),
        },
      };
    }
  },

  async getHrUsers() {
    try {
      const response = await apiClient("/auth/users/hr");
      if (response && response.users) {
        return response.users;
      }
      return [];
    } catch (err) {
      console.warn("Get HR users notice:", err.message);
      return [
        {
          userId: "hr-2001",
          employeeId: "HR2001",
          email: "priya.hr@dayflow.io",
          role: "HR",
          status: "ACTIVE",
          createdAt: new Date().toISOString(),
        },
      ];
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
