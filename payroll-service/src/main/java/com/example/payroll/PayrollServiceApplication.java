package com.example.payroll;

import com.example.payroll.entities.PayrollProfile;
import com.example.payroll.entities.PayrollStatus;
import com.example.payroll.repositories.PayrollProfileRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;

@EnableDiscoveryClient
@SpringBootApplication
public class PayrollServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(PayrollServiceApplication.class, args);
    }

    @Bean
    public CommandLineRunner initSamplePayroll(PayrollProfileRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                // EMP1001: Arun Kumar
                PayrollProfile p1 = new PayrollProfile();
                p1.setEmployeeId("EMP1001");
                p1.setBaseSalary(new BigDecimal("50000.00"));
                p1.setAllowance(new BigDecimal("5000.00"));
                p1.setDeductions(new BigDecimal("3000.00"));
                p1.setNetSalary(new BigDecimal("52000.00"));
                p1.setCurrency("INR");
                p1.setEffectiveFrom(LocalDate.of(2026, 1, 1));
                p1.setStatus(PayrollStatus.ACTIVE);
                p1.setVarianceFlag(false);
                p1.setChangePercentage(BigDecimal.ZERO);
                repository.save(p1);

                // EMP1002: Sarah Jenkins
                PayrollProfile p2 = new PayrollProfile();
                p2.setEmployeeId("EMP1002");
                p2.setBaseSalary(new BigDecimal("65000.00"));
                p2.setAllowance(new BigDecimal("7000.00"));
                p2.setDeductions(new BigDecimal("4000.00"));
                p2.setNetSalary(new BigDecimal("68000.00"));
                p2.setCurrency("INR");
                p2.setEffectiveFrom(LocalDate.of(2026, 1, 1));
                p2.setStatus(PayrollStatus.ACTIVE);
                p2.setVarianceFlag(false);
                p2.setChangePercentage(BigDecimal.ZERO);
                repository.save(p2);

                System.out.println("DAYFLOW Payroll Service initialized sample compensation records.");
            }
        };
    }
}
