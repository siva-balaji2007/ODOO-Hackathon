package tn.esprit.intelligence.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import tn.esprit.intelligence.models.Insight;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class SummaryResponse {

    private String overallRisk;
    private int criticalCount;
    private int highCount;
    private int mediumCount;
    private int lowCount;
    private Insight topIssue;

    public SummaryResponse() {}

    public String getOverallRisk() {
        return overallRisk;
    }

    public void setOverallRisk(String overallRisk) {
        this.overallRisk = overallRisk;
    }

    public int getCriticalCount() {
        return criticalCount;
    }

    public void setCriticalCount(int criticalCount) {
        this.criticalCount = criticalCount;
    }

    public int getHighCount() {
        return highCount;
    }

    public void setHighCount(int highCount) {
        this.highCount = highCount;
    }

    public int getMediumCount() {
        return mediumCount;
    }

    public void setMediumCount(int mediumCount) {
        this.mediumCount = mediumCount;
    }

    public int getLowCount() {
        return lowCount;
    }

    public void setLowCount(int lowCount) {
        this.lowCount = lowCount;
    }

    public Insight getTopIssue() {
        return topIssue;
    }

    public void setTopIssue(Insight topIssue) {
        this.topIssue = topIssue;
    }
}
