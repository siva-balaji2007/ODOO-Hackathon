package tn.esprit.intelligence.dto;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonInclude;
import tn.esprit.intelligence.models.Insight;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class InsightsResponse {

    private List<Insight> insights = new ArrayList<>();
    private int total;
    private Map<String, String> systemStatus = new HashMap<>();

    public InsightsResponse() {}

    public InsightsResponse(List<Insight> insights, Map<String, String> systemStatus) {
        this.insights = insights != null ? insights : new ArrayList<>();
        this.total = this.insights.size();
        this.systemStatus = systemStatus != null ? systemStatus : new HashMap<>();
    }

    public List<Insight> getInsights() {
        return insights;
    }

    public void setInsights(List<Insight> insights) {
        this.insights = insights;
        this.total = insights != null ? insights.size() : 0;
    }

    public int getTotal() {
        return total;
    }

    public void setTotal(int total) {
        this.total = total;
    }

    public Map<String, String> getSystemStatus() {
        return systemStatus;
    }

    public void setSystemStatus(Map<String, String> systemStatus) {
        this.systemStatus = systemStatus;
    }
}
