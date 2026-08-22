package tn.esprit.intelligence.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class DepartmentAvailabilityDto {

    private String department;
    private int totalEmployees;
    private int unavailableEmployees;
    private int availableEmployees;
    private double availabilityRatio;
    private String riskLevel; // LOW, MEDIUM, HIGH, CRITICAL
    private boolean warning;

    public DepartmentAvailabilityDto() {}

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
    }

    public int getUnavailableEmployees() {
        return unavailableEmployees;
    }

    public void setUnavailableEmployees(int unavailableEmployees) {
        this.unavailableEmployees = unavailableEmployees;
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
