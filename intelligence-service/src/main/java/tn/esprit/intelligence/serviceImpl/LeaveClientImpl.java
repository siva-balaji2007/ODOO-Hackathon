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
import tn.esprit.intelligence.dto.DepartmentAvailabilityDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;
import tn.esprit.intelligence.service.LeaveClient;

@Service
public class LeaveClientImpl implements LeaveClient {

    private static final Logger logger = LoggerFactory.getLogger(LeaveClientImpl.class);

    @Autowired
    private RestTemplate restTemplate;

    @Value("${dayflow.leave-service.url:http://leave-service:8086}")
    private String leaveServiceUrl;

    private boolean lastAvailable = true;

    private HttpHeaders createHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-User-Role", "ADMIN");
        headers.set("X-Employee-Id", "SYSTEM_INTELLIGENCE");
        return headers;
    }

    @Override
    public List<LeaveRecordDto> getAllLeaves() {
        try {
            String url = leaveServiceUrl + "/api/leaves";
            HttpEntity<Void> entity = new HttpEntity<>(createHeaders());
            ResponseEntity<ApiResponse<List<LeaveRecordDto>>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<List<LeaveRecordDto>>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            lastAvailable = false;
            logger.warn("Could not retrieve leaves from {}: {}", leaveServiceUrl, e.getMessage());
        }
        return Collections.emptyList();
    }

    @Override
    public DepartmentAvailabilityDto getDepartmentAvailability(String department) {
        if (department == null || department.trim().isEmpty()) {
            return null;
        }

        try {
            String url = leaveServiceUrl + "/api/leaves/impact/department/" + department;
            HttpEntity<Void> entity = new HttpEntity<>(createHeaders());
            ResponseEntity<ApiResponse<DepartmentAvailabilityDto>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<DepartmentAvailabilityDto>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            lastAvailable = false;
            logger.warn("Could not retrieve department availability for {} from {}: {}", department, leaveServiceUrl, e.getMessage());
        }
        return null;
    }

    @Override
    public boolean isAvailable() {
        return lastAvailable;
    }
}
