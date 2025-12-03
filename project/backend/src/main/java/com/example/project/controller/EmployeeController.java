package com.example.project.controller;
import com.example.project.entity.Employee;
import com.example.project.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    // -------------------- REGISTER EMPLOYEE --------------------
    @PostMapping
    public ResponseEntity<Employee> register(@RequestBody Employee employee) {
        return ResponseEntity.ok(employeeService.register(employee));
    }

    // -------------------- GET ALL EMPLOYEES --------------------
    @GetMapping
    public List<Employee> getAll() {
        return employeeService.getAll();
    }

    // -------------------- GET EMPLOYEE BY ID --------------------
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getById(@PathVariable Long id) {
        Employee employee = employeeService.getById(id);
        return ResponseEntity.ok(employee);
    }

    // -------------------- UPDATE EMPLOYEE --------------------
    @PutMapping("/{id}")
    public ResponseEntity<Employee> update(@PathVariable Long id, @RequestBody Employee employee) {
        return ResponseEntity.ok(employeeService.update(id, employee));
    }

    // -------------------- DELETE EMPLOYEE --------------------
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        employeeService.delete(id);
        return ResponseEntity.ok("Deleted Successfully");
    }

    // -------------------- CHECK DUPLICATE EMPCODE --------------------
    @GetMapping("/check-empcode/{code}")
    public ResponseEntity<Map<String, Boolean>> checkEmpCode(@PathVariable String code) {
        boolean exists = employeeService.checkEmpCode(code);
        return ResponseEntity.ok(Map.of("exists", exists));
    }
}
