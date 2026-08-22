package tn.esprit.intelligence.controllers;

import java.util.List;
import javax.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.intelligence.dto.ApiResponse;
import tn.esprit.intelligence.dto.InsightsResponse;
import tn.esprit.intelligence.dto.MetricsResponse;
import tn.esprit.intelligence.dto.SummaryResponse;
import tn.esprit.intelligence.models.DepartmentRiskScore;
import tn.esprit.intelligence.models.InsightPriority;
import tn.esprit.intelligence.models.InsightSource;
import tn.esprit.intelligence.security.JwtUtils;
import tn.esprit.intelligence.security.UserPrincipal;
import tn.esprit.intelligence.service.IntelligenceService;

@RestController
@RequestMapping({"/api/intelligence", "/intelligence", ""})
public class IntelligenceController {

    @Autowired
    private IntelligenceService intelligenceService;

    @Autowired
    private JwtUtils jwtUtils;

    /**
     * Primary HR Operational Insights Feed
     * GET /api/intelligence/insights or /insights
     */
    @GetMapping("/insights")
    public ResponseEntity<ApiResponse<InsightsResponse>> getInsights(
            @RequestParam(value = "priority", required = false) InsightPriority priority,
            @RequestParam(value = "source", required = false) InsightSource source,
            @RequestParam(value = "department", required = false) String department,
            @RequestParam(value = "actionRequired", required = false) Boolean actionRequired,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        InsightsResponse response = intelligenceService.getInsights(user, priority, source, department, actionRequired);
        return ResponseEntity.ok(ApiResponse.success("Insights retrieved successfully.", response));
    }

    /**
     * Real-time Operational HR Metrics
     * GET /api/intelligence/metrics or /metrics
     */
    @GetMapping("/metrics")
    public ResponseEntity<ApiResponse<MetricsResponse>> getMetrics(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        MetricsResponse response = intelligenceService.getMetrics(user);
        return ResponseEntity.ok(ApiResponse.success("Operational metrics retrieved successfully.", response));
    }

    /**
     * Compact HR Executive Summary & Top Issue
     * GET /api/intelligence/summary or /summary
     */
    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<SummaryResponse>> getSummary(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        SummaryResponse response = intelligenceService.getSummary(user);
        return ResponseEntity.ok(ApiResponse.success("Operational summary retrieved successfully.", response));
    }

    /**
     * Department-level Deterministic Operational Risk Scorecards (0-100)
     * GET /api/intelligence/risks or /risks
     */
    @GetMapping("/risks")
    public ResponseEntity<ApiResponse<List<DepartmentRiskScore>>> getDepartmentRisks(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        List<DepartmentRiskScore> risks = intelligenceService.getDepartmentRiskScores(user);
        return ResponseEntity.ok(ApiResponse.success("Department operational risk scores computed successfully.", risks));
    }

    /**
     * Top Operational Risk Decision for HR Command Banner
     * GET /api/intelligence/risks/top or /risks/top
     */
    @GetMapping("/risks/top")
    public ResponseEntity<ApiResponse<DepartmentRiskScore>> getTopOperationalRisk(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        DepartmentRiskScore topRisk = intelligenceService.getTopOperationalRisk(user);
        return ResponseEntity.ok(ApiResponse.success("Top operational risk decision retrieved.", topRisk));
    }
}
