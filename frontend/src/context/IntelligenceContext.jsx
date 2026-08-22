import React, { createContext, useContext, useState, useEffect } from "react";
import { intelligenceApi, MOCK_DEPARTMENT_RISKS, MOCK_OPERATIONAL_INSIGHTS } from "../services/intelligenceApi";

const IntelligenceContext = createContext(null);

export function IntelligenceProvider({ children }) {
  const [insights, setInsights] = useState(MOCK_OPERATIONAL_INSIGHTS);
  const [departmentRisks, setDepartmentRisks] = useState(MOCK_DEPARTMENT_RISKS);
  const [topRisk, setTopRisk] = useState(MOCK_DEPARTMENT_RISKS[0]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Interactive Live Scenario Simulator for Hackathon Wow Demo
  const [isSimulatedCrisis, setIsSimulatedCrisis] = useState(true);

  async function loadIntelligenceData() {
    setLoading(true);
    try {
      const [insightsData, risksData, metricsData] = await Promise.allSettled([
        intelligenceApi.getInsights(),
        intelligenceApi.getDepartmentRisks(),
        intelligenceApi.getMetrics(),
      ]);

      if (insightsData.status === "fulfilled" && insightsData.value) {
        setInsights(insightsData.value);
      }
      if (risksData.status === "fulfilled" && risksData.value) {
        setDepartmentRisks(risksData.value);
        if (risksData.value.length > 0) {
          setTopRisk(risksData.value[0]);
        }
      }
      if (metricsData.status === "fulfilled" && metricsData.value) {
        setMetrics(metricsData.value);
      }
      setLastUpdated(new Date());
    } catch (e) {
      console.error("Error loading intelligence data", e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIntelligenceData();
  }, []);

  const resolveInsight = async (id) => {
    setInsights((prev) =>
      prev.map((ins) => (ins.id === id ? { ...ins, status: "Resolved", actionRequired: false } : ins))
    );
  };

  const toggleScenarioSimulation = () => {
    setIsSimulatedCrisis((prev) => {
      const next = !prev;
      if (next) {
        // Crisis State (Engineering 82/100 CRITICAL)
        setDepartmentRisks(MOCK_DEPARTMENT_RISKS);
        setTopRisk(MOCK_DEPARTMENT_RISKS[0]);
        setInsights(MOCK_OPERATIONAL_INSIGHTS);
      } else {
        // Balanced Normal State
        const healthyRisks = MOCK_DEPARTMENT_RISKS.map((d) => ({
          ...d,
          overallScore: Math.min(20, d.overallScore),
          riskLevel: "LOW",
          availabilityScore: 0,
          attendanceScore: 0,
          payrollScore: 0,
          criticalityWeight: 0,
          whatHappened: `${d.department} is operating within nominal thresholds.`,
          why: "Zero unresolved cross-domain bottlenecks.",
          impact: "Nominal operational risk.",
          recommendedAction: "Routine shift monitoring.",
          actionType: "NONE",
          actionLabel: "View Summary",
        }));
        setDepartmentRisks(healthyRisks);
        setTopRisk(healthyRisks[0]);
        setInsights(MOCK_OPERATIONAL_INSIGHTS.filter((i) => !i.isCorrelated));
      }
      return next;
    });
  };

  const activeInsights = insights.filter((i) => i.status !== "Resolved" && i.actionRequired !== false);
  const pendingCount = activeInsights.length;

  return (
    <IntelligenceContext.Provider
      value={{
        insights,
        activeInsights,
        pendingCount,
        departmentRisks,
        topRisk,
        metrics,
        loading,
        lastUpdated,
        isSimulatedCrisis,
        toggleScenarioSimulation,
        resolveInsight,
        refreshIntelligence: loadIntelligenceData,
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
