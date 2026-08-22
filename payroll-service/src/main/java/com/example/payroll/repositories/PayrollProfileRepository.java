package com.example.payroll.repositories;

import com.example.payroll.entities.PayrollProfile;
import com.example.payroll.entities.PayrollStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface PayrollProfileRepository extends JpaRepository<PayrollProfile, Long> {

    Optional<PayrollProfile> findByEmployeeIdAndStatus(String employeeId, PayrollStatus status);

    List<PayrollProfile> findByEmployeeIdOrderByCreatedAtDesc(String employeeId);

    List<PayrollProfile> findByVarianceFlagTrueAndStatus(PayrollStatus status);

    List<PayrollProfile> findByStatus(PayrollStatus status);

    boolean existsByEmployeeIdAndStatus(String employeeId, PayrollStatus status);

    @Query("SELECT COUNT(DISTINCT p.employeeId) FROM PayrollProfile p WHERE p.status = 'ACTIVE'")
    long countActiveEmployeesWithPayroll();

    @Query("SELECT SUM(p.baseSalary) FROM PayrollProfile p WHERE p.status = 'ACTIVE'")
    java.math.BigDecimal sumTotalBaseSalary();

    @Query("SELECT SUM(p.allowance) FROM PayrollProfile p WHERE p.status = 'ACTIVE'")
    java.math.BigDecimal sumTotalAllowance();

    @Query("SELECT SUM(p.deductions) FROM PayrollProfile p WHERE p.status = 'ACTIVE'")
    java.math.BigDecimal sumTotalDeductions();

    @Query("SELECT SUM(p.netSalary) FROM PayrollProfile p WHERE p.status = 'ACTIVE'")
    java.math.BigDecimal sumTotalNetPayroll();

    long countByStatus(PayrollStatus status);
}
