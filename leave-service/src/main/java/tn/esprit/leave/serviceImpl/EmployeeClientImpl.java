package tn.esprit.leave.serviceImpl;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import tn.esprit.leave.dto.ApiResponse;
import tn.esprit.leave.dto.EmployeeResponse;
import tn.esprit.leave.dto.EmployeeSummaryResponse;
import tn.esprit.leave.service.EmployeeClient;

@Service
public class EmployeeClientImpl implements EmployeeClient {

    private static final Logger logger = LoggerFactory.getLogger(EmployeeClientImpl.class);

    @Autowired
    private RestTemplate restTemplate;

    @Value("${dayflow.employee-service.url:http://employee-service:8082}")
    private String employeeServiceUrl;

    @Override
    public EmployeeSummaryResponse getEmployeeSummary(String employeeId) {
        if (employeeId == null || employeeId.trim().isEmpty()) {
            return null;
        }

        try {
            String url = employeeServiceUrl + "/employees/" + employeeId + "/summary";
            ResponseEntity<ApiResponse<EmployeeSummaryResponse>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<ApiResponse<EmployeeSummaryResponse>>() {}
            );

            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            logger.warn("Could not retrieve employee summary for {} from {}: {}", employeeId, employeeServiceUrl, e.getMessage());
        }

        // Fallback default summary if employee-service is temporarily unreachable
        EmployeeSummaryResponse fallback = new EmployeeSummaryResponse();
        fallback.setEmployeeId(employeeId);
        fallback.setName(employeeId);
        fallback.setDepartment("Engineering");
        fallback.setStatus("ACTIVE");
        return fallback;
    }

    @Override
    public List<EmployeeResponse> getActiveEmployeesByDepartment(String department) {
        if (department == null || department.trim().isEmpty()) {
            return Collections.emptyList();
        }

        try {
            String url = employeeServiceUrl + "/employees?department=" + department + "&status=ACTIVE";
            HttpHeaders headers = new HttpHeaders();
            headers.set("X-User-Role", "ADMIN");
            headers.set("X-Employee-Id", "SYSTEM");
            HttpEntity<Void> entity = new HttpEntity<>(headers);

            ResponseEntity<ApiResponse<List<EmployeeResponse>>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<List<EmployeeResponse>>>() {}
            );

            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            logger.warn("Could not retrieve department employees for {} from {}: {}", department, employeeServiceUrl, e.getMessage());
        }

        return Collections.emptyList();
    }
}
