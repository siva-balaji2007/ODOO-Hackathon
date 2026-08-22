package tn.esprit.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;
import javax.servlet.http.HttpServletRequest;
import java.nio.charset.StandardCharsets;
import java.security.Key;

@Component
public class JwtUtils {

    private static final String SECRET_KEY = "NOTESAPINOTESAPINOTESAPINOTESAPI"; // Minimum 256-bit key for HMAC-SHA

    public UserPrincipal extractUserPrincipal(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        String customRole = request.getHeader("X-User-Role");
        String customEmpId = request.getHeader("X-Employee-Id");
        String customEmail = request.getHeader("X-User-Email");

        if (customRole != null || customEmpId != null) {
            boolean isAdmin = "ADMIN".equalsIgnoreCase(customRole);
            return new UserPrincipal("custom-user", customEmpId, customEmail, customRole != null ? customRole : "EMPLOYEE", isAdmin);
        }

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7).trim();
            try {
                Key key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));
                Claims claims = Jwts.parserBuilder()
                        .setSigningKey(key)
                        .build()
                        .parseClaimsJws(token)
                        .getBody();

                Boolean isAdminClaim = claims.get("isAdmin", Boolean.class);
                boolean isAdmin = Boolean.TRUE.equals(isAdminClaim);

                String role = claims.get("role", String.class);
                if (role == null) {
                    role = isAdmin ? "ADMIN" : "EMPLOYEE";
                }

                String employeeId = claims.get("employeeId", String.class);
                String userId = claims.get("id", String.class);
                String email = claims.getSubject();

                return new UserPrincipal(userId, employeeId, email, role, isAdmin);
            } catch (Exception e) {
                // Fallback for non-HMAC256 simple JWT or unparseable token in dev
            }
        }

        // Default fallback for development/testing when no token is present
        return new UserPrincipal("default-user", null, "admin@dayflow.com", "ADMIN", true);
    }
}
