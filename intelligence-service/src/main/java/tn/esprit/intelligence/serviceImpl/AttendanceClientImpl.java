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
import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.AttendanceRecordDto;
import tn.esprit.intelligence.service.AttendanceClient;

@Service
public class AttendanceClientImpl implements AttendanceClient {

    private static final Logger logger = LoggerFactory.getLogger(AttendanceClientImpl.class);

    @Autowired
    private RestTemplate restTemplate;

    @Value("${dayflow.attendance-service.url:http://attendance-service:8083}")
    private String attendanceServiceUrl;

    private boolean lastAvailable = true;

    private HttpHeaders createHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-User-Role", "ADMIN");
        headers.set("X-Employee-Id", "SYSTEM_INTELLIGENCE");
        return headers;
    }

    @Override
    public List<AttendanceAnomalyDto> getAttendanceAnomalies() {
        try {
            String url = attendanceServiceUrl + "/api/attendance/anomalies";
            HttpEntity<Void> entity = new HttpEntity<>(createHeaders());
            ResponseEntity<ApiResponse<List<AttendanceAnomalyDto>>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<List<AttendanceAnomalyDto>>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            lastAvailable = false;
            logger.warn("Could not retrieve attendance anomalies from {}: {}", attendanceServiceUrl, e.getMessage());
        }
        return Collections.emptyList();
    }

    @Override
    public List<AttendanceRecordDto> getTeamAttendanceToday() {
        try {
            String url = attendanceServiceUrl + "/api/attendance/team";
            HttpEntity<Void> entity = new HttpEntity<>(createHeaders());
            ResponseEntity<ApiResponse<List<AttendanceRecordDto>>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<List<AttendanceRecordDto>>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            lastAvailable = false;
            logger.warn("Could not retrieve team attendance from {}: {}", attendanceServiceUrl, e.getMessage());
        }
        return Collections.emptyList();
    }

    @Override
    public boolean isAvailable() {
        return lastAvailable;
    }
}
