package com.example.project.repository;
import com.example.project.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmployeeRepo extends JpaRepository<Employee, Long> {

    Optional<Employee> findByEmpCode(String empCode);

    boolean existsByEmpCode(String empCode);
}
