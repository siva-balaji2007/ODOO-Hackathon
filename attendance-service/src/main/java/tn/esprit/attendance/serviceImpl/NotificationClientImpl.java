package tn.esprit.attendance.serviceImpl;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import tn.esprit.attendance.dto.NotificationRequest;
import tn.esprit.attendance.service.NotificationClient;

@Service
public class NotificationClientImpl implements NotificationClient {

    private static final Logger logger = LoggerFactory.getLogger(NotificationClientImpl.class);

    @Autowired
    private RestTemplate restTemplate;

    @Value("${dayflow.notification-service.url:http://notification-service:8084}")
    private String notificationServiceUrl;

    @Value("${dayflow.internal.api-key:DAYFLOW_INTERNAL_SECRET_2026}")
    private String internalApiKey;

    @Override
    public boolean sendNotification(NotificationRequest notificationRequest) {
        if (notificationRequest == null) {
            return false;
        }

        try {
            String url = notificationServiceUrl + "/internal/notifications";

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("X-Internal-Api-Key", internalApiKey);

            HttpEntity<NotificationRequest> entity = new HttpEntity<>(notificationRequest, headers);
            restTemplate.postForEntity(url, entity, String.class);
            logger.info("Successfully sent notification for anomaly: {} (Employee: {})", notificationRequest.getTitle(), notificationRequest.getRecipientEmployeeId());
            return true;
        } catch (Exception e) {
            logger.warn("Notification Service call to {} failed: {}. Anomaly persisted locally.", notificationServiceUrl, e.getMessage());
            return false;
        }
    }
}
