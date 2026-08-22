package tn.esprit.attendance.serviceImpl;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import tn.esprit.attendance.dto.ApiResponse;
import tn.esprit.attendance.dto.EmployeeSummaryResponse;
import tn.esprit.attendance.service.EmployeeClient;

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

        // Fallback default summary if employee-service is unreachable
        EmployeeSummaryResponse fallback = new EmployeeSummaryResponse();
        fallback.setEmployeeId(employeeId);
        fallback.setName(employeeId);
        return fallback;
    }
}
