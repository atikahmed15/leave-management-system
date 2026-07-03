package com.proteccio.leavemanagement.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.proteccio.leavemanagement.dto.EmployeeDashboardResponse;
import com.proteccio.leavemanagement.dto.LoginRequest;
import com.proteccio.leavemanagement.dto.LoginResponse;
import com.proteccio.leavemanagement.dto.ManagerDashboardResponse;
import com.proteccio.leavemanagement.entity.Employee;
import com.proteccio.leavemanagement.service.EmployeeService;

@RestController
@RequestMapping("/employees")
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    @PostMapping
    public Employee saveEmployee(@Valid @RequestBody Employee employee) {
        return employeeService.saveEmployee(employee);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest loginRequest) {
        return employeeService.login(loginRequest.getEmail(), loginRequest.getPassword());
    }

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    @GetMapping("/id/{id}")
    public Optional<Employee> getEmployeeById(@PathVariable Long id) {
        return employeeService.getEmployeeById(id);
    }

    @PutMapping("/id/{id}")
    public Employee updateEmployee(@PathVariable Long id,
                                   @Valid @RequestBody Employee employee) {
        return employeeService.saveEmployee(employee);
    }

    @DeleteMapping("/id/{id}")
    public void deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
    }

    @GetMapping("/search")
    public List<Employee> searchEmployees(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String role) {

        return employeeService.searchEmployees(name, department, role);
    }

    @GetMapping("/dashboard/{id}")
    public EmployeeDashboardResponse getDashboard(@PathVariable Long id) {
        return employeeService.getDashboard(id);
    }

    @GetMapping("/manager/dashboard")
    public ManagerDashboardResponse getManagerDashboard() {
        return employeeService.getManagerDashboard();
    }

    @PostMapping("/logout")
    public String logout() {
        return "Logged out successfully";
    }
}