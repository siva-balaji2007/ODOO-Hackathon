package tn.esprit.leave.repositories;

import java.time.LocalDate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import tn.esprit.leave.entities.LeaveRequest;
import tn.esprit.leave.entities.LeaveStatus;
import tn.esprit.leave.entities.LeaveType;

@Repository
public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {

    List<LeaveRequest> findByEmployeeIdOrderByCreatedAtDesc(String employeeId);

    List<LeaveRequest> findByEmployeeIdAndTypeAndStatus(String employeeId, LeaveType type, LeaveStatus status);

    List<LeaveRequest> findByEmployeeIdAndStatus(String employeeId, LeaveStatus status);

    List<LeaveRequest> findByStatusOrderByCreatedAtDesc(LeaveStatus status);

    List<LeaveRequest> findAllByOrderByCreatedAtDesc();

    @Query("SELECT l FROM LeaveRequest l WHERE l.employeeId = :employeeId AND l.status IN :statuses AND l.startDate <= :endDate AND l.endDate >= :startDate")
    List<LeaveRequest> findOverlappingLeaves(
        @Param("employeeId") String employeeId,
        @Param("startDate") LocalDate startDate,
        @Param("endDate") LocalDate endDate,
        @Param("statuses") List<LeaveStatus> statuses
    );

    @Query("SELECT l FROM LeaveRequest l WHERE l.employeeId IN :employeeIds AND l.status IN :statuses AND l.startDate <= :endDate AND l.endDate >= :startDate")
    List<LeaveRequest> findDepartmentOverlappingLeaves(
        @Param("employeeIds") List<String> employeeIds,
        @Param("startDate") LocalDate startDate,
        @Param("endDate") LocalDate endDate,
        @Param("statuses") List<LeaveStatus> statuses
    );

    @Query("SELECT l FROM LeaveRequest l WHERE l.employeeId = :employeeId AND l.status = 'APPROVED' AND l.startDate >= :yearStart AND l.endDate <= :yearEnd")
    List<LeaveRequest> findApprovedLeavesInYear(
        @Param("employeeId") String employeeId,
        @Param("yearStart") LocalDate yearStart,
        @Param("yearEnd") LocalDate yearEnd
    );
}
