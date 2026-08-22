package tn.esprit.intelligence.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class MetricsResponse {

    private int totalEmployees;
    private int presentToday;
    private int attendanceAnomalies;
    private int missingCheckouts;
    private int pendingLeaves;
    private int availabilityRiskCount;
    private int payrollReviewCount;
    private int criticalInsights;
    private int highPriorityInsights;

    public MetricsResponse() {}

    public int getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(int totalEmployees) {
        this.totalEmployees = totalEmployees;
    }

    public int getPresentToday() {
        return presentToday;
    }

    public void setPresentToday(int presentToday) {
        this.presentToday = presentToday;
    }

    public int getAttendanceAnomalies() {
        return attendanceAnomalies;
    }

    public void setAttendanceAnomalies(int attendanceAnomalies) {
        this.attendanceAnomalies = attendanceAnomalies;
    }

    public int getMissingCheckouts() {
        return missingCheckouts;
    }

    public void setMissingCheckouts(int missingCheckouts) {
        this.missingCheckouts = missingCheckouts;
    }

    public int getPendingLeaves() {
        return pendingLeaves;
    }

    public void setPendingLeaves(int pendingLeaves) {
        this.pendingLeaves = pendingLeaves;
    }

    public int getAvailabilityRiskCount() {
        return availabilityRiskCount;
    }

    public void setAvailabilityRiskCount(int availabilityRiskCount) {
        this.availabilityRiskCount = availabilityRiskCount;
    }

    public int getPayrollReviewCount() {
        return payrollReviewCount;
    }

    public void setPayrollReviewCount(int payrollReviewCount) {
        this.payrollReviewCount = payrollReviewCount;
    }

    public int getCriticalInsights() {
        return criticalInsights;
    }

    public void setCriticalInsights(int criticalInsights) {
        this.criticalInsights = criticalInsights;
    }

    public int getHighPriorityInsights() {
        return highPriorityInsights;
    }

    public void setHighPriorityInsights(int highPriorityInsights) {
        this.highPriorityInsights = highPriorityInsights;
    }
}
