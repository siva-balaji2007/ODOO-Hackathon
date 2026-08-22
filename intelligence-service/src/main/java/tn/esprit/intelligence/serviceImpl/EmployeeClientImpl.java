package tn.esprit.intelligence.serviceImpl;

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
import tn.esprit.intelligence.dto.ApiResponse;
import tn.esprit.intelligence.dto.EmployeeResponse;
import tn.esprit.intelligence.dto.EmployeeSummaryDto;
import tn.esprit.intelligence.service.EmployeeClient;

@Service
public class EmployeeClientImpl implements EmployeeClient {

    private static final Logger logger = LoggerFactory.getLogger(EmployeeClientImpl.class);

    @Autowired
    private RestTemplate restTemplate;

    @Value("${dayflow.employee-service.url:http://employee-service:8082}")
    private String employeeServiceUrl;

    private boolean lastAvailable = true;

    private HttpHeaders createHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-User-Role", "ADMIN");
        headers.set("X-Employee-Id", "SYSTEM_INTELLIGENCE");
        return headers;
    }

    @Override
    public List<EmployeeResponse> getAllEmployees() {
        try {
            String url = employeeServiceUrl + "/employees";
            HttpEntity<Void> entity = new HttpEntity<>(createHeaders());
            ResponseEntity<ApiResponse<List<EmployeeResponse>>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<List<EmployeeResponse>>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            lastAvailable = false;
            logger.warn("Could not retrieve all employees from {}: {}", employeeServiceUrl, e.getMessage());
        }
        return Collections.emptyList();
    }

    @Override
    public EmployeeSummaryDto getEmployeeSummary(String employeeId) {
        if (employeeId == null || employeeId.trim().isEmpty()) {
            return null;
        }

        try {
            String url = employeeServiceUrl + "/employees/" + employeeId + "/summary";
            ResponseEntity<ApiResponse<EmployeeSummaryDto>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                null,
                new ParameterizedTypeReference<ApiResponse<EmployeeSummaryDto>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            logger.warn("Could not retrieve employee summary for {} from {}: {}", employeeId, employeeServiceUrl, e.getMessage());
        }
        return null;
    }

    @Override
    public boolean isAvailable() {
        return lastAvailable;
    }
}
