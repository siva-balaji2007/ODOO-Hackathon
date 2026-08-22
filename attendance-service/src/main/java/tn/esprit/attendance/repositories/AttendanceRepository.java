package tn.esprit.attendance.repositories;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import tn.esprit.attendance.entities.Attendance;
import tn.esprit.attendance.entities.AttendanceStatus;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    Optional<Attendance> findByEmployeeIdAndDate(String employeeId, LocalDate date);

    boolean existsByEmployeeIdAndDate(String employeeId, LocalDate date);

    List<Attendance> findByEmployeeIdOrderByDateDesc(String employeeId);

    List<Attendance> findByEmployeeIdAndDateBetweenOrderByDateAsc(String employeeId, LocalDate from, LocalDate to);

    List<Attendance> findByEmployeeIdAndDateBetweenOrderByDateDesc(String employeeId, LocalDate from, LocalDate to);

    List<Attendance> findByDate(LocalDate date);

    List<Attendance> findByDateAndStatus(LocalDate date, AttendanceStatus status);

    List<Attendance> findByCheckOutTimeIsNullAndDateLessThanEqual(LocalDate date);

    long countByEmployeeIdAndStatusAndDateBetween(String employeeId, AttendanceStatus status, LocalDate from, LocalDate to);

    @Query("SELECT a FROM Attendance a WHERE a.employeeId = :employeeId AND a.date >= :startDate AND a.date <= :endDate ORDER BY a.date ASC")
    List<Attendance> findWeeklyRecords(
        @Param("employeeId") String employeeId,
        @Param("startDate") LocalDate startDate,
        @Param("endDate") LocalDate endDate
    );
}
