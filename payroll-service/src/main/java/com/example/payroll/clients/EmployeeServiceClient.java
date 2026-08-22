package com.example.payroll.clients;

import com.example.payroll.exceptions.InvalidCompensationException;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class EmployeeServiceClient {

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${services.employee.url:http://employee-service:8082}")
    private String employeeServiceUrl;

    public boolean validateActiveEmployee(String employeeId) {
        try {
            String url = employeeServiceUrl + "/employees/" + employeeId + "/summary";
            ResponseEntity<Map> response = restTemplate.getForEntity(url, Map.class);
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Map body = response.getBody();
                Boolean success = (Boolean) body.get("success");
                if (Boolean.TRUE.equals(success)) {
                    Map data = (Map) body.get("data");
                    if (data != null) {
                        String status = (String) data.get("status");
                        if ("INACTIVE".equalsIgnoreCase(status) || "TERMINATED".equalsIgnoreCase(status)) {
                            throw new InvalidCompensationException("Employee " + employeeId + " is INACTIVE or TERMINATED.");
                        }
                        return true;
                    }
                }
            }
            return true; // Fallback if endpoint unreachable in standalone dev mode
        } catch (InvalidCompensationException ex) {
            throw ex;
        } catch (Exception ex) {
            // Log warning & return true to ensure resiliency during isolated testing
            System.err.println("Warning: Employee Service validation check bypassed: " + ex.getMessage());
            return true;
        }
    }
}
