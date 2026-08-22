package tn.esprit.intelligence.serviceImpl;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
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
import tn.esprit.intelligence.dto.PayrollVarianceDto;
import tn.esprit.intelligence.service.PayrollClient;

@Service
public class PayrollClientImpl implements PayrollClient {

    private static final Logger logger = LoggerFactory.getLogger(PayrollClientImpl.class);

    @Autowired
    private RestTemplate restTemplate;

    @Value("${dayflow.payroll-service.url:http://payroll-service:8084}")
    private String payrollServiceUrl;

    private boolean lastAvailable = true;

    private HttpHeaders createHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-User-Role", "ADMIN");
        headers.set("X-Employee-Id", "SYSTEM_INTELLIGENCE");
        return headers;
    }

    @Override
    public List<PayrollVarianceDto> getPayrollVariances() {
        // 1. Try actual endpoint implemented in payroll-service: GET /api/payroll/flags
        try {
            String url = payrollServiceUrl + "/api/payroll/flags";
            HttpEntity<Void> entity = new HttpEntity<>(createHeaders());
            ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<Map<String, Object>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().get("flags") instanceof List) {
                List<?> list = (List<?>) response.getBody().get("flags");
                List<PayrollVarianceDto> result = new ArrayList<>();
                for (Object item : list) {
                    if (item instanceof Map) {
                        Map<?, ?> map = (Map<?, ?>) item;
                        PayrollVarianceDto dto = new PayrollVarianceDto();
                        dto.setId(map.get("id") != null ? String.valueOf(map.get("id")) : null);
                        dto.setEmployeeId(map.get("employeeId") != null ? String.valueOf(map.get("employeeId")) : null);
                        if (map.get("oldBaseSalary") != null) {
                            dto.setPreviousSalary(Double.valueOf(String.valueOf(map.get("oldBaseSalary"))));
                        }
                        if (map.get("newBaseSalary") != null) {
                            dto.setNewSalary(Double.valueOf(String.valueOf(map.get("newBaseSalary"))));
                        }
                        if (map.get("changePercentage") != null) {
                            dto.setVariancePercentage(Double.valueOf(String.valueOf(map.get("changePercentage"))));
                        }
                        if (map.get("type") != null) {
                            dto.setReason(String.valueOf(map.get("type")));
                        }
                        if (map.get("severity") != null) {
                            dto.setSeverity(String.valueOf(map.get("severity")));
                        }
                        if (map.get("status") != null) {
                            dto.setStatus(String.valueOf(map.get("status")));
                        }
                        result.add(dto);
                    }
                }
                return result;
            }
        } catch (Exception e) {
            logger.debug("Attempting fallback payroll endpoint after flags query: {}", e.getMessage());
        }

        // 2. Fallback attempt: GET /api/payroll/variances
        try {
            String url = payrollServiceUrl + "/api/payroll/variances";
            HttpEntity<Void> entity = new HttpEntity<>(createHeaders());
            ResponseEntity<ApiResponse<List<PayrollVarianceDto>>> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                new ParameterizedTypeReference<ApiResponse<List<PayrollVarianceDto>>>() {}
            );

            lastAvailable = true;
            if (response.getBody() != null && response.getBody().getData() != null) {
                return response.getBody().getData();
            }
        } catch (Exception e) {
            lastAvailable = false;
            logger.warn("Could not retrieve payroll variances from {}: {}", payrollServiceUrl, e.getMessage());
        }

        return Collections.emptyList();
    }

    @Override
    public boolean isAvailable() {
        return lastAvailable;
    }
}
