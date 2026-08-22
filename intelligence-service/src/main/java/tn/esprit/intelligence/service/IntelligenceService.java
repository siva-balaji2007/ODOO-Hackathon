package tn.esprit.intelligence.service;

import java.util.List;
import tn.esprit.intelligence.dto.InsightsResponse;
import tn.esprit.intelligence.dto.MetricsResponse;
import tn.esprit.intelligence.dto.SummaryResponse;
import tn.esprit.intelligence.models.DepartmentRiskScore;
import tn.esprit.intelligence.models.InsightPriority;
import tn.esprit.intelligence.models.InsightSource;
import tn.esprit.intelligence.security.UserPrincipal;

public interface IntelligenceService {

    InsightsResponse getInsights(UserPrincipal user, InsightPriority priority, InsightSource source, String department, Boolean actionRequired);

    MetricsResponse getMetrics(UserPrincipal user);

    SummaryResponse getSummary(UserPrincipal user);

    List<DepartmentRiskScore> getDepartmentRiskScores(UserPrincipal user);

    DepartmentRiskScore getTopOperationalRisk(UserPrincipal user);
}
