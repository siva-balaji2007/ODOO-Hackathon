import React, { createContext, useContext, useState, useEffect } from "react";
import { intelligenceApi, MOCK_INSIGHTS } from "../services/intelligenceApi";

const IntelligenceContext = createContext(null);

export function IntelligenceProvider({ children }) {
  const [insights, setInsights] = useState(MOCK_INSIGHTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadInsights() {
      setLoading(true);
      try {
        const data = await intelligenceApi.getInsights();
        setInsights(data);
      } catch (e) {
        console.error("Error loading insights", e);
      } finally {
        setLoading(false);
      }
    }
    loadInsights();
  }, []);

  const resolveInsight = async (id) => {
    await intelligenceApi.resolveInsight(id);
    setInsights((prev) =>
      prev.map((ins) => (ins.id === id ? { ...ins, status: "Resolved", requiresAction: false } : ins))
    );
  };

  const activeInsights = insights.filter((i) => i.status !== "Resolved");
  const pendingCount = activeInsights.length;

  return (
    <IntelligenceContext.Provider
      value={{
        insights,
        activeInsights,
        pendingCount,
        loading,
        resolveInsight,
      }}
    >
      {children}
    </IntelligenceContext.Provider>
  );
}

export function useIntelligence() {
  const context = useContext(IntelligenceContext);
  if (!context) {
    throw new Error("useIntelligence must be used within IntelligenceProvider");
  }
  return context;
}
