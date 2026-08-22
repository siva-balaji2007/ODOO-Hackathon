package tn.esprit.dto;

import tn.esprit.entities.Employee;

public class EmployeeSummaryResponse {

    private String employeeId;
    private String name;
    private String department;
    private String position;
    private String status;

    public EmployeeSummaryResponse() {}

    public EmployeeSummaryResponse(Employee employee) {
        if (employee != null) {
            this.employeeId = employee.getEmployeeId();
            this.name = (employee.getFirstName() != null ? employee.getFirstName() : "") + " " +
                        (employee.getLastName() != null ? employee.getLastName() : "");
            this.department = employee.getDepartment();
            this.position = employee.getPosition();
            this.status = employee.getEmploymentStatus();
        }
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getPosition() {
        return position;
    }

    public void setPosition(String position) {
        this.position = position;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
