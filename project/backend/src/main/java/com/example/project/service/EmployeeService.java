package com.example.project.service;
import com.example.project.entity.Employee;
import com.example.project.exception.DuplicateEmpCodeException;
import com.example.project.exception.EmployeeNotFoundException;
import com.example.project.repository.EmployeeRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepo employeeRepo;

    public EmployeeService(EmployeeRepo employeeRepo) {
        this.employeeRepo = employeeRepo;
    }

    public Employee register(Employee employee) {
        if (employeeRepo.existsByEmpCode(employee.getEmpCode())) {
            throw new DuplicateEmpCodeException("Employee Code already exists!");
        }
        return employeeRepo.save(employee);
    }

    public List<Employee> getAll() {
        return employeeRepo.findAll();
    }

    public Employee getById(Long id) {
        return employeeRepo.findById(id)
                .orElseThrow(() ->
                        new EmployeeNotFoundException("Employee not found with ID: " + id));
    }

    public Employee update(Long id, Employee employeeData) {
        Employee emp = getById(id);
        emp.setFirstName(employeeData.getFirstName());
        emp.setLastName(employeeData.getLastName());
        emp.setEmpCode(employeeData.getEmpCode());
        emp.setGender(employeeData.getGender());
        emp.setLocation(employeeData.getLocation());
        emp.setDepartment(employeeData.getDepartment());
        emp.setDob(employeeData.getDob());
        emp.setEmploymentStatus(employeeData.getEmploymentStatus());
        emp.setEmail(employeeData.getEmail());
        emp.setStartDate(employeeData.getStartDate());
        emp.setJobTitle(employeeData.getJobTitle());
        return employeeRepo.save(emp);
    }

    public void delete(Long id) {
        if (!employeeRepo.existsById(id)) {
            throw new EmployeeNotFoundException("Employee not found with ID: " + id);
        }
        employeeRepo.deleteById(id);
    }

    public boolean checkEmpCode(String code) {
        return employeeRepo.existsByEmpCode(code);
    }
}
