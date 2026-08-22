package tn.esprit.leave.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class DepartmentAvailabilityResponse {

    private String department;
    private int totalEmployees;
    private int unavailableEmployees;
    private int availableEmployees;
    private double availabilityRatio;
    private String riskLevel;
    private boolean warning;

    public DepartmentAvailabilityResponse() {}

    public DepartmentAvailabilityResponse(String department, int totalEmployees, int unavailableEmployees, double availabilityRatio, String riskLevel, boolean warning) {
        this.department = department;
        this.totalEmployees = totalEmployees;
        this.unavailableEmployees = unavailableEmployees;
        this.availableEmployees = Math.max(0, totalEmployees - unavailableEmployees);
        this.availabilityRatio = availabilityRatio;
        this.riskLevel = riskLevel;
        this.warning = warning;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public int getTotalEmployees() {
        return totalEmployees;
    }

    public void setTotalEmployees(int totalEmployees) {
        this.totalEmployees = totalEmployees;
        this.availableEmployees = Math.max(0, this.totalEmployees - this.unavailableEmployees);
    }

    public int getUnavailableEmployees() {
        return unavailableEmployees;
    }

    public void setUnavailableEmployees(int unavailableEmployees) {
        this.unavailableEmployees = unavailableEmployees;
        this.availableEmployees = Math.max(0, this.totalEmployees - this.unavailableEmployees);
    }

    public int getAvailableEmployees() {
        return availableEmployees;
    }

    public void setAvailableEmployees(int availableEmployees) {
        this.availableEmployees = availableEmployees;
    }

    public double getAvailabilityRatio() {
        return availabilityRatio;
    }

    public void setAvailabilityRatio(double availabilityRatio) {
        this.availabilityRatio = availabilityRatio;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }

    public boolean isWarning() {
        return warning;
    }

    public void setWarning(boolean warning) {
        this.warning = warning;
    }
}
