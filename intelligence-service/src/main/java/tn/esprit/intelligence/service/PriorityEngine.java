package tn.esprit.intelligence.service;

import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;
import tn.esprit.intelligence.dto.PayrollVarianceDto;
import tn.esprit.intelligence.models.Insight;

public interface PriorityEngine {

    Insight fromAttendanceAnomaly(AttendanceAnomalyDto anomaly);

    Insight fromLeaveRisk(LeaveRecordDto leave);

    Insight fromPayrollVariance(PayrollVarianceDto variance);
}
