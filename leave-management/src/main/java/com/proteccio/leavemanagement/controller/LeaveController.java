package com.proteccio.leavemanagement.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.proteccio.leavemanagement.entity.Leave;
import com.proteccio.leavemanagement.service.LeaveService;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:5173")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    // Apply Leave
    @PostMapping
    public Leave applyLeave(@RequestBody Leave leave,
            @RequestHeader("Authorization") String token) {
        return leaveService.applyLeave(leave, token);
    }

    // Get All Leaves
    @GetMapping
    public List<Leave> getAllLeaves() {
        return leaveService.getAllLeaves();
    }
    @GetMapping("/my")
    public List<Leave> getMyLeaves(@RequestHeader("Authorization") String token) {
        return leaveService.getMyLeaves(token);
    }

    // Pending Leaves
    @GetMapping("/pending")
    public List<Leave> getPendingLeaves() {
        return leaveService.getPendingLeaves();
    }

    // Employee Leaves
    @GetMapping("/employee/{id}")
    public List<Leave> getEmployeeLeaves(@PathVariable Long id) {
        return leaveService.getLeavesByEmployee(id);
    }

    // Approve Leave
    @PutMapping("/{id}/approve")
    public Leave approve(@PathVariable Long id) {
        return leaveService.approveLeave(id);
    }

    // Reject Leave
    @PutMapping("/{id}/reject")
    public Leave reject(@PathVariable Long id,
                        @RequestBody Map<String, String> body) {
        return leaveService.rejectLeave(id, body.get("managerComment"));
    }

    // Delete Leave
    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        leaveService.deleteLeave(id);
        return "Deleted successfully";
    }
}