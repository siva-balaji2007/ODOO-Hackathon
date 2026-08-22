package tn.esprit;

import java.time.LocalDate;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.context.annotation.Bean;
import tn.esprit.entities.Employee;
import tn.esprit.repository.EmployeeRepository;

@EnableDiscoveryClient
@SpringBootApplication
public class EmployeeServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(EmployeeServiceApplication.class, args);
    }

    @Bean
    public CommandLineRunner initSampleData(EmployeeRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                Employee emp1 = new Employee(
                        null, "EMP1001", "Arun", "Kumar", "arun@example.com",
                        "+1-555-0192", "123 Tech Lane, San Jose, CA", "https://i.pravatar.cc/150?img=11",
                        "Engineering", "Software Engineer", LocalDate.of(2023, 1, 15),
                        "ACTIVE", "EMPLOYEE", LocalDate.of(1995, 6, 12)
                );

                Employee emp2 = new Employee(
                        null, "EMP1002", "Sarah", "Jenkins", "sarah.j@example.com",
                        "+1-555-0144", "456 Corporate Blvd, Austin, TX", "https://i.pravatar.cc/150?img=5",
                        "Human Resources", "HR Manager", LocalDate.of(2021, 3, 1),
                        "ACTIVE", "HR", LocalDate.of(1990, 4, 20)
                );

                Employee emp3 = new Employee(
                        null, "EMP1003", "Michael", "Scott", "admin@dayflow.com",
                        "+1-555-0100", "1725 Slough Avenue, Scranton, PA", "https://i.pravatar.cc/150?img=12",
                        "Management", "Regional Manager", LocalDate.of(2020, 5, 10),
                        "ACTIVE", "ADMIN", LocalDate.of(1975, 3, 15)
                );

                repository.save(emp1);
                repository.save(emp2);
                repository.save(emp3);
                System.out.println("Initialized DAYFLOW sample employee records in Employee Service H2 Database.");
            }
        };
    }
}
