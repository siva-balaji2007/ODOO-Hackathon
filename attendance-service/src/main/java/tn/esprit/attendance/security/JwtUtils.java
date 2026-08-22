package tn.esprit.attendance.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import javax.servlet.http.HttpServletRequest;
import java.nio.charset.StandardCharsets;
import java.security.Key;

@Component
public class JwtUtils {

    @Value("${jwt.secret:DAYFLOW_SECURE_JWT_SECRET_KEY_2026}")
    private String jwtSecret;

    public UserPrincipal extractUserPrincipal(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        String customRole = request.getHeader("X-User-Role");
        String customEmpId = request.getHeader("X-Employee-Id");
        String customEmail = request.getHeader("X-User-Email");
        String customUserId = request.getHeader("X-User-Id");

        // Prefer Gateway propagated headers if provided
        if (customEmpId != null || customRole != null) {
            String role = customRole != null ? customRole.toUpperCase() : "EMPLOYEE";
            boolean isAdmin = "ADMIN".equalsIgnoreCase(role);
            return new UserPrincipal(
                customUserId != null ? customUserId : "gateway-user",
                customEmpId,
                customEmail,
                role,
                isAdmin
            );
        }

        // Parse Bearer JWT token if available
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7).trim();
            try {
                String secretKey = (jwtSecret != null && jwtSecret.length() >= 32)
                        ? jwtSecret
                        : "DAYFLOW_SECURE_JWT_SECRET_KEY_2026_LONG_KEY";
                Key key = Keys.hmacShaKeyFor(secretKey.getBytes(StandardCharsets.UTF_8));
                Claims claims = Jwts.parserBuilder()
                        .setSigningKey(key)
                        .build()
                        .parseClaimsJws(token)
                        .getBody();

                String employeeId = claims.get("employeeId", String.class);
                String userId = claims.get("userId", String.class);
                if (userId == null) {
                    userId = claims.get("id", String.class);
                }
                String email = claims.get("email", String.class);
                if (email == null) {
                    email = claims.getSubject();
                }
                String role = claims.get("role", String.class);
                Boolean isAdminClaim = claims.get("isAdmin", Boolean.class);
                boolean isAdmin = Boolean.TRUE.equals(isAdminClaim) || "ADMIN".equalsIgnoreCase(role);
                if (role == null) {
                    role = isAdmin ? "ADMIN" : "EMPLOYEE";
                }

                return new UserPrincipal(userId, employeeId, email, role, isAdmin);
            } catch (Exception e) {
                // If JWT verification fails, log or fall through
            }
        }

        // Fallback for development / unauthenticated requests
        return null;
    }
}
