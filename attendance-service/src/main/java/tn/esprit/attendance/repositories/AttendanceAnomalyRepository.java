package tn.esprit.attendance.repositories;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tn.esprit.attendance.entities.AnomalyStatus;
import tn.esprit.attendance.entities.AnomalyType;
import tn.esprit.attendance.entities.AttendanceAnomaly;

@Repository
public interface AttendanceAnomalyRepository extends JpaRepository<AttendanceAnomaly, Long> {

    List<AttendanceAnomaly> findByEmployeeIdOrderByDateDesc(String employeeId);

    List<AttendanceAnomaly> findByStatusOrderByDateDesc(AnomalyStatus status);

    List<AttendanceAnomaly> findAllByOrderByDateDesc();

    Optional<AttendanceAnomaly> findByEmployeeIdAndTypeAndDate(String employeeId, AnomalyType type, LocalDate date);

    boolean existsByEmployeeIdAndTypeAndDate(String employeeId, AnomalyType type, LocalDate date);
}
