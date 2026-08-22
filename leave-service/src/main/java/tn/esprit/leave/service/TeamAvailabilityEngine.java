package tn.esprit.leave.service;

import java.time.LocalDate;
import tn.esprit.leave.dto.DepartmentAvailabilityResponse;
import tn.esprit.leave.entities.LeaveRequest;

public interface TeamAvailabilityEngine {

    void calculateAndSetAvailability(LeaveRequest leaveRequest, String department);

    DepartmentAvailabilityResponse evaluateDepartmentAvailability(String department, LocalDate startDate, LocalDate endDate);
}
