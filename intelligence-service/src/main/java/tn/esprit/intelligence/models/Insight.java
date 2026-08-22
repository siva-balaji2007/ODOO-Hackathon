package tn.esprit.intelligence.models;

import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class Insight {

    private String id;
    private InsightType type;
    private InsightPriority priority;
    private InsightSeverity severity;
    private String title;
    private String message;
    private String employeeId;
    private String employeeName;
    private String department;
    private InsightSource source;
    private String referenceId;
    private Boolean actionRequired;
    private LocalDateTime createdAt;

    // Decision Engine Structured Fields
    private String whatHappened;
    private String why;
    private String impact;
    private String recommendedAction;
    private String actionType;
    private String actionRoute;
    private String actionLabel;
    private Boolean isCorrelated;
    private Integer riskScore;

    public Insight() {
        this.createdAt = LocalDateTime.now();
        this.actionRequired = true;
    }

    public Insight(String id, InsightType type, InsightPriority priority, InsightSeverity severity,
                   String title, String message, String employeeId, String department,
                   InsightSource source, String referenceId, Boolean actionRequired) {
        this.id = id;
        this.type = type;
        this.priority = priority;
        this.severity = severity;
        this.title = title;
        this.message = message;
        this.employeeId = employeeId;
        this.department = department;
        this.source = source;
        this.referenceId = referenceId;
        this.actionRequired = actionRequired != null ? actionRequired : true;
        this.createdAt = LocalDateTime.now();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public InsightType getType() {
        return type;
    }

    public void setType(InsightType type) {
        this.type = type;
    }

    public InsightPriority getPriority() {
        return priority;
    }

    public void setPriority(InsightPriority priority) {
        this.priority = priority;
    }

    public InsightSeverity getSeverity() {
        return severity;
    }

    public void setSeverity(InsightSeverity severity) {
        this.severity = severity;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public InsightSource getSource() {
        return source;
    }

    public void setSource(InsightSource source) {
        this.source = source;
    }

    public String getReferenceId() {
        return referenceId;
    }

    public void setReferenceId(String referenceId) {
        this.referenceId = referenceId;
    }

    public Boolean getActionRequired() {
        return actionRequired;
    }

    public void setActionRequired(Boolean actionRequired) {
        this.actionRequired = actionRequired;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getWhatHappened() {
        return whatHappened;
    }

    public void setWhatHappened(String whatHappened) {
        this.whatHappened = whatHappened;
    }

    public String getWhy() {
        return why;
    }

    public void setWhy(String why) {
        this.why = why;
    }

    public String getImpact() {
        return impact;
    }

    public void setImpact(String impact) {
        this.impact = impact;
    }

    public String getRecommendedAction() {
        return recommendedAction;
    }

    public void setRecommendedAction(String recommendedAction) {
        this.recommendedAction = recommendedAction;
    }

    public String getActionType() {
        return actionType;
    }

    public void setActionType(String actionType) {
        this.actionType = actionType;
    }

    public String getActionRoute() {
        return actionRoute;
    }

    public void setActionRoute(String actionRoute) {
        this.actionRoute = actionRoute;
    }

    public String getActionLabel() {
        return actionLabel;
    }

    public void setActionLabel(String actionLabel) {
        this.actionLabel = actionLabel;
    }

    public Boolean getIsCorrelated() {
        return isCorrelated;
    }

    public void setIsCorrelated(Boolean isCorrelated) {
        this.isCorrelated = isCorrelated;
    }

    public Integer getRiskScore() {
        return riskScore;
    }

    public void setRiskScore(Integer riskScore) {
        this.riskScore = riskScore;
    }
}
