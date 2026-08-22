package tn.esprit.intelligence.service;

import java.util.List;
import tn.esprit.intelligence.dto.DepartmentAvailabilityDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;

public interface LeaveClient {

    List<LeaveRecordDto> getAllLeaves();

    DepartmentAvailabilityDto getDepartmentAvailability(String department);

    boolean isAvailable();
}
