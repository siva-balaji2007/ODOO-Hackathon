package tn.esprit.attendance.dto;

import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonInclude;
import tn.esprit.attendance.entities.AnomalySeverity;
import tn.esprit.attendance.entities.AnomalyStatus;
import tn.esprit.attendance.entities.AnomalyType;
import tn.esprit.attendance.entities.AttendanceAnomaly;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class AttendanceAnomalyResponse {

    private String id;
    private Long numericId;
    private AnomalyType type;
    private String employeeId;
    private String employeeName;
    private AnomalySeverity severity;
    private String reason;
    private LocalDate date;
    private AnomalyStatus status;

    public AttendanceAnomalyResponse() {}

    public static AttendanceAnomalyResponse fromEntity(AttendanceAnomaly a) {
        if (a == null) return null;
        AttendanceAnomalyResponse res = new AttendanceAnomalyResponse();
        res.setId(a.getAnomalyCode());
        res.setNumericId(a.getId());
        res.setType(a.getType());
        res.setEmployeeId(a.getEmployeeId());
        res.setSeverity(a.getSeverity());
        res.setReason(a.getReason());
        res.setDate(a.getDate());
        res.setStatus(a.getStatus());
        return res;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Long getNumericId() {
        return numericId;
    }

    public void setNumericId(Long numericId) {
        this.numericId = numericId;
    }

    public AnomalyType getType() {
        return type;
    }

    public void setType(AnomalyType type) {
        this.type = type;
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

    public AnomalySeverity getSeverity() {
        return severity;
    }

    public void setSeverity(AnomalySeverity severity) {
        this.severity = severity;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public AnomalyStatus getStatus() {
        return status;
    }

    public void setStatus(AnomalyStatus status) {
        this.status = status;
    }
}
