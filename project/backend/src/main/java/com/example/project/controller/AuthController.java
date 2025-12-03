package com.example.project.controller;
import com.example.project.entity.Employee;
import com.example.project.entity.User;
import com.example.project.repository.UserRepo;
import com.example.project.service.EmployeeService;
import com.example.project.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final UserRepo userRepo;
    private final EmployeeService employeeService;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authManager;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        UsernamePasswordAuthenticationToken token = new UsernamePasswordAuthenticationToken(user.getUsername(),
                user.getPassword());

        try {
            authManager.authenticate(token);
        } catch (BadCredentialsException ex) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Invalid username or password");
        }

        return jwtUtil.generateToken(user.getUsername());
    }

    @PostMapping("/register-employee")
    public Employee registerEmployee(@RequestBody Employee employee) {
        Employee saved = employeeService.register(employee);
        User loginUser = new User();
        loginUser.setUsername(employee.getEmail());
        loginUser.setPassword(passwordEncoder.encode(employee.getEmpCode()));
        loginUser.setRole("USER");
        userRepo.save(loginUser);
        return saved;
    }
    @GetMapping("/profile")
    public String profile() {
        return "You accessed secured API Successfully 🔒";
    }
}
