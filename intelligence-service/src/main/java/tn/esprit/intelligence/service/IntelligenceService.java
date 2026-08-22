package tn.esprit.intelligence.service;

import tn.esprit.intelligence.dto.InsightsResponse;
import tn.esprit.intelligence.dto.MetricsResponse;
import tn.esprit.intelligence.dto.SummaryResponse;
import tn.esprit.intelligence.models.InsightPriority;
import tn.esprit.intelligence.models.InsightSource;
import tn.esprit.intelligence.security.UserPrincipal;

public interface IntelligenceService {

    InsightsResponse getInsights(UserPrincipal user, InsightPriority priority, InsightSource source, String department, Boolean actionRequired);

    MetricsResponse getMetrics(UserPrincipal user);

    SummaryResponse getSummary(UserPrincipal user);
}
