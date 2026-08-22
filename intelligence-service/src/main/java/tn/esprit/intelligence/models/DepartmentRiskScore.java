package tn.esprit.intelligence.models;

public class DepartmentRiskScore {
    private String department;
    private int overallScore;
    private String riskLevel;
    private double availabilityScore;
    private double attendanceScore;
    private double payrollScore;
    private double criticalityWeight;
    private double minAvailability;
    private int anomalyCount;
    private int varianceCount;
    private int pendingLeavesCount;
    private String primaryFactor;
    private String whatHappened;
    private String why;
    private String impact;
    private String recommendedAction;
    private String actionType;
    private String actionRoute;
    private String actionLabel;

    public DepartmentRiskScore() {}

    public DepartmentRiskScore(String department, int overallScore, String riskLevel,
                               double availabilityScore, double attendanceScore, double payrollScore,
                               double criticalityWeight, double minAvailability, int anomalyCount,
                               int varianceCount, int pendingLeavesCount, String primaryFactor,
                               String whatHappened, String why, String impact, String recommendedAction,
                               String actionType, String actionRoute, String actionLabel) {
        this.department = department;
        this.overallScore = overallScore;
        this.riskLevel = riskLevel;
        this.availabilityScore = availabilityScore;
        this.attendanceScore = attendanceScore;
        this.payrollScore = payrollScore;
        this.criticalityWeight = criticalityWeight;
        this.minAvailability = minAvailability;
        this.anomalyCount = anomalyCount;
        this.varianceCount = varianceCount;
        this.pendingLeavesCount = pendingLeavesCount;
        this.primaryFactor = primaryFactor;
        this.whatHappened = whatHappened;
        this.why = why;
        this.impact = impact;
        this.recommendedAction = recommendedAction;
        this.actionType = actionType;
        this.actionRoute = actionRoute;
        this.actionLabel = actionLabel;
    }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public int getOverallScore() { return overallScore; }
    public void setOverallScore(int overallScore) { this.overallScore = overallScore; }

    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }

    public double getAvailabilityScore() { return availabilityScore; }
    public void setAvailabilityScore(double availabilityScore) { this.availabilityScore = availabilityScore; }

    public double getAttendanceScore() { return attendanceScore; }
    public void setAttendanceScore(double attendanceScore) { this.attendanceScore = attendanceScore; }

    public double getPayrollScore() { return payrollScore; }
    public void setPayrollScore(double payrollScore) { this.payrollScore = payrollScore; }

    public double getCriticalityWeight() { return criticalityWeight; }
    public void setCriticalityWeight(double criticalityWeight) { this.criticalityWeight = criticalityWeight; }

    public double getMinAvailability() { return minAvailability; }
    public void setMinAvailability(double minAvailability) { this.minAvailability = minAvailability; }

    public int getAnomalyCount() { return anomalyCount; }
    public void setAnomalyCount(int anomalyCount) { this.anomalyCount = anomalyCount; }

    public int getVarianceCount() { return varianceCount; }
    public void setVarianceCount(int varianceCount) { this.varianceCount = varianceCount; }

    public int getPendingLeavesCount() { return pendingLeavesCount; }
    public void setPendingLeavesCount(int pendingLeavesCount) { this.pendingLeavesCount = pendingLeavesCount; }

    public String getPrimaryFactor() { return primaryFactor; }
    public void setPrimaryFactor(String primaryFactor) { this.primaryFactor = primaryFactor; }

    public String getWhatHappened() { return whatHappened; }
    public void setWhatHappened(String whatHappened) { this.whatHappened = whatHappened; }

    public String getWhy() { return why; }
    public void setWhy(String why) { this.why = why; }

    public String getImpact() { return impact; }
    public void setImpact(String impact) { this.impact = impact; }

    public String getRecommendedAction() { return recommendedAction; }
    public void setRecommendedAction(String recommendedAction) { this.recommendedAction = recommendedAction; }

    public String getActionType() { return actionType; }
    public void setActionType(String actionType) { this.actionType = actionType; }

    public String getActionRoute() { return actionRoute; }
    public void setActionRoute(String actionRoute) { this.actionRoute = actionRoute; }

    public String getActionLabel() { return actionLabel; }
    public void setActionLabel(String actionLabel) { this.actionLabel = actionLabel; }
}
