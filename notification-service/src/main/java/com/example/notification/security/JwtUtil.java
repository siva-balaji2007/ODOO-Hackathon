package com.example.notification.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.Map;

/**
 * Minimal HS256 JWT reader/verifier for tokens issued by auth-service
 * (see auth-service/controllers/userController.js, secret "NOTESAPI").
 *
 * No new third-party JWT library is introduced - signature verification is
 * done with java.security/javax.crypto (already on the JDK) and payload
 * parsing uses Jackson, which is already a transitive dependency of
 * spring-boot-starter-web. This keeps the technology stack unchanged while
 * letting the service identify the caller, per the "use the existing
 * JWT/Gateway architecture" requirement.
 */
@Component
public class JwtUtil {

    @Value("${security.jwt.secret}")
    private String secret;

    private final ObjectMapper objectMapper = new ObjectMapper();

    public AuthenticatedUser parse(String authorizationHeader) {
        String token = extractToken(authorizationHeader);
        if (token == null) {
            return null;
        }

        String[] parts = token.split("\\.");
        if (parts.length != 3) {
            return null;
        }

        if (!isSignatureValid(parts[0], parts[1], parts[2])) {
            return null;
        }

        try {
            byte[] payloadBytes = Base64.getUrlDecoder().decode(pad(parts[1]));
            Map<?, ?> claims = objectMapper.readValue(payloadBytes, Map.class);

            Object idClaim = claims.get("id");
            if (idClaim == null) {
                return null;
            }

            boolean isAdmin = false;
            Object isAdminClaim = claims.get("isAdmin");
            if (isAdminClaim instanceof Number) {
                isAdmin = ((Number) isAdminClaim).intValue() != 0;
            } else if (isAdminClaim instanceof Boolean) {
                isAdmin = (Boolean) isAdminClaim;
            }

            return new AuthenticatedUser(String.valueOf(idClaim), isAdmin);
        } catch (Exception e) {
            return null;
        }
    }

    private boolean isSignatureValid(String headerB64, String payloadB64, String signatureB64) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] expected = mac.doFinal((headerB64 + "." + payloadB64).getBytes(StandardCharsets.UTF_8));
            byte[] actual = Base64.getUrlDecoder().decode(pad(signatureB64));
            return java.security.MessageDigest.isEqual(expected, actual);
        } catch (Exception e) {
            return false;
        }
    }

    private String extractToken(String authorizationHeader) {
        if (authorizationHeader == null || authorizationHeader.trim().isEmpty()) {
            return null;
        }
        String trimmed = authorizationHeader.trim();
        if (trimmed.regionMatches(true, 0, "Bearer ", 0, 7)) {
            return trimmed.substring(7).trim();
        }
        return trimmed;
    }

    private String pad(String base64Url) {
        int padding = (4 - base64Url.length() % 4) % 4;
        StringBuilder sb = new StringBuilder(base64Url);
        for (int i = 0; i < padding; i++) {
            sb.append("=");
        }
        return sb.toString();
    }
}
