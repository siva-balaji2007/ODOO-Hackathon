import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi, DEMO_PRESETS } from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initializeAuth() {
      const token = localStorage.getItem("dayflow_jwt");
      const cachedUser = localStorage.getItem("dayflow_user");
      
      if (token && cachedUser) {
        try {
          setUser(JSON.parse(cachedUser));
        } catch {
          setUser(null);
        }
      }

      try {
        if (token) {
          const freshUser = await authApi.getCurrentUser();
          if (freshUser) {
            setUser(freshUser);
          }
        }
      } catch (err) {
        console.warn("Auth initialization notice:", err.message);
      } finally {
        setLoading(false);
      }
    }
    initializeAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await authApi.login(email, password);
      if (res && res.user) {
        setUser(res.user);
      }
      return res;
    } finally {
      setLoading(false);
    }
  };

  const register = async (employeeId, email, password, role) => {
    setLoading(true);
    try {
      const res = await authApi.register(employeeId, email, password, role);
      if (res && res.user) {
        setUser(res.user);
      }
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  const switchRolePreset = (presetKey) => {
    const preset = DEMO_PRESETS[presetKey.toLowerCase()];
    if (preset) {
      setUser(preset);
      localStorage.setItem("dayflow_user", JSON.stringify(preset));
      localStorage.setItem("dayflow_jwt", "demo-token-" + preset.role.toLowerCase());
    }
  };

  const roleUpper = (user?.role || "").toUpperCase();
  const isHr = roleUpper === "HR" || roleUpper === "ADMIN";
  const isAdmin = roleUpper === "ADMIN";
  const isEmployee = !isHr;

  return (
    <AuthContext.Provider
      value={{
        user,
        role: roleUpper || "EMPLOYEE",
        isHr,
        isAdmin,
        isEmployee,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        switchRolePreset,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
