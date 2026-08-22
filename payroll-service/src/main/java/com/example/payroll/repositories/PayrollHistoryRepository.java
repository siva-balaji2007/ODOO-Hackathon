package com.example.payroll.repositories;

import com.example.payroll.entities.PayrollHistory;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PayrollHistoryRepository extends JpaRepository<PayrollHistory, Long> {

    List<PayrollHistory> findByEmployeeIdOrderByCreatedAtDesc(String employeeId);
}
