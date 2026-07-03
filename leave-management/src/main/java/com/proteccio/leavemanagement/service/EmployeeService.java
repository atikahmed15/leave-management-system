package com.proteccio.leavemanagement.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.proteccio.leavemanagement.dto.LoginResponse;
import com.proteccio.leavemanagement.dto.EmployeeDashboardResponse;
import com.proteccio.leavemanagement.dto.ManagerDashboardResponse;
import com.proteccio.leavemanagement.entity.Employee;
import com.proteccio.leavemanagement.entity.Leave;
import com.proteccio.leavemanagement.repository.EmployeeRepository;
import com.proteccio.leavemanagement.repository.LeaveRepository;
import com.proteccio.leavemanagement.security.JwtService;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private LeaveRepository leaveRepository;

    @Autowired
    private JwtService jwtService;

    // LOGIN
    public LoginResponse login(String email, String password) {

        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Invalid Email"));

        if (!employee.getPassword().equals(password)) {
            throw new RuntimeException("Invalid Password");
        }

        String token = jwtService.generateToken(employee.getEmail(), employee.getRole());

        return new LoginResponse(
                token,
                employee.getId(),
                employee.getName(),
                employee.getRole()
        );
    }

    // EMPLOYEE DASHBOARD
    public EmployeeDashboardResponse getDashboard(Long employeeId) {

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        long total = leaveRepository.countByEmployee(employee);

        long approved = leaveRepository.countByEmployeeAndStatus(employee, "APPROVED");

        long pending = leaveRepository.countByEmployeeAndStatus(employee, "PENDING");

        long rejected = leaveRepository.countByEmployeeAndStatus(employee, "REJECTED");

        return new EmployeeDashboardResponse(total, approved, pending, rejected);
    }

    // MANAGER DASHBOARD
    public ManagerDashboardResponse getManagerDashboard() {

        long totalEmployees = employeeRepository.count();
        long pendingLeaves = leaveRepository.countByStatus("PENDING");
        long approvedLeaves = leaveRepository.countByStatus("APPROVED");
        long rejectedLeaves = leaveRepository.countByStatus("REJECTED");

        return new ManagerDashboardResponse(
                totalEmployees,
                pendingLeaves,
                approvedLeaves,
                rejectedLeaves
        );
    }

    // CRUD
    public Employee saveEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Optional<Employee> getEmployeeById(Long id) {
        return employeeRepository.findById(id);
    }

    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }

    public Optional<Employee> findByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }

    // SEARCH (FIXED)
    public List<Employee> searchEmployees(String name, String department, String role) {

        if (name != null && !name.isEmpty()) {
            return employeeRepository.findByNameContainingIgnoreCase(name);
        }

        if (department != null && !department.isEmpty()) {
            return employeeRepository.findByDepartmentContainingIgnoreCase(department);
        }

        if (role != null && !role.isEmpty()) {
            return employeeRepository.findByRoleContainingIgnoreCase(role);
        }

        return employeeRepository.findAll();
    }
}