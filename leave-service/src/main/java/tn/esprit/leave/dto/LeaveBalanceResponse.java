package tn.esprit.leave.dto;

import java.util.HashMap;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class LeaveBalanceResponse {

    private String employeeId;
    private String employeeName;
    private Map<String, BalanceDetailDto> balances = new HashMap<>();

    public LeaveBalanceResponse() {}

    public LeaveBalanceResponse(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public Map<String, BalanceDetailDto> getBalances() {
        return balances;
    }

    public void setBalances(Map<String, BalanceDetailDto> balances) {
        this.balances = balances;
    }
}
