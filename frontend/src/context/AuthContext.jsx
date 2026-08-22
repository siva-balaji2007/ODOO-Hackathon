import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi, MOCK_USERS } from "../services/authApi";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(MOCK_USERS.employee);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadUser() {
      try {
        const current = await authApi.getCurrentUser();
        if (current) setUser(current);
      } catch (e) {
        console.error("Failed loading auth user", e);
      }
    }
    loadUser();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await authApi.login(email, password);
      setUser(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const register = async (employeeId, email, password, role) => {
    setLoading(true);
    try {
      const res = await authApi.register(employeeId, email, password, role);
      setUser(res.user);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authApi.logout();
    setUser(null);
  };

  const switchRole = (roleName) => {
    if (roleName === "HR") {
      setUser(MOCK_USERS.hr);
    } else {
      setUser(MOCK_USERS.employee);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || "Employee",
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        switchRole,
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
