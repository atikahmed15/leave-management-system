package com.proteccio.leavemanagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.proteccio.leavemanagement.entity.Employee;
import com.proteccio.leavemanagement.entity.Leave;
import com.proteccio.leavemanagement.repository.EmployeeRepository;
import com.proteccio.leavemanagement.repository.LeaveRepository;
import com.proteccio.leavemanagement.security.JwtService;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository leaveRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private JwtService jwtService;

    // ==============================
    // APPLY LEAVE (JWT BASED)
    // ==============================
    public Leave applyLeave(Leave leave, String token) {

        String jwt = token.substring(7); // remove "Bearer "
        String email = jwtService.extractUsername(jwt);

        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        leave.setEmployee(employee);
        leave.setStatus("PENDING");

        return leaveRepository.save(leave);
    }

    // ==============================
    // GET ALL LEAVES (ADMIN/MANAGER)
    // ==============================
    public List<Leave> getAllLeaves() {
        return leaveRepository.findAll();
    }

    // ==============================
    // GET PENDING LEAVES
    // ==============================
    public List<Leave> getPendingLeaves() {
        return leaveRepository.findByStatus("PENDING");
    }

    // ==============================
    // GET LEAVE BY ID
    // ==============================
    public Leave getLeaveById(Long id) {
        return leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));
    }

    // ==============================
    // UPDATE LEAVE
    // ==============================
    public Leave updateLeave(Long id, Leave leave) {

        Leave existing = leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        existing.setLeaveType(leave.getLeaveType());
        existing.setStartDate(leave.getStartDate());
        existing.setEndDate(leave.getEndDate());
        existing.setReason(leave.getReason());

        return leaveRepository.save(existing);
    }

    // ==============================
    // APPROVE LEAVE
    // ==============================
    public Leave approveLeave(Long id) {

        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        leave.setStatus("APPROVED");

        return leaveRepository.save(leave);
    }

    // ==============================
    // REJECT LEAVE
    // ==============================
    public Leave rejectLeave(Long id, String managerComment) {

        Leave leave = leaveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        leave.setStatus("REJECTED");
        leave.setManagerComment(managerComment);

        return leaveRepository.save(leave);
    }

    // ==============================
    // DELETE LEAVE
    // ==============================
    public void deleteLeave(Long id) {
        leaveRepository.deleteById(id);
    }

    // ==============================
    // EMPLOYEE LEAVE HISTORY (BY ID)
    // ==============================
    public List<Leave> getLeavesByEmployee(Long employeeId) {

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        return leaveRepository.findByEmployee(employee);
    }

    // ==============================
    // MY LEAVES (JWT BASED - BEST VERSION)
    // ==============================
    public List<Leave> getMyLeaves(String token) {

        String jwt = token.substring(7);
        String email = jwtService.extractUsername(jwt);

        Employee employee = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        return leaveRepository.findByEmployee(employee);
    }
}