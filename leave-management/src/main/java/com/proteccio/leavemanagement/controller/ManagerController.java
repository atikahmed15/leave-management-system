package com.proteccio.leavemanagement.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.proteccio.leavemanagement.entity.Leave;
import com.proteccio.leavemanagement.service.LeaveService;

@RestController
@RequestMapping("/api/manager")
@CrossOrigin(origins = "http://localhost:5173")
public class ManagerController {

    @Autowired
    private LeaveService leaveService;

    // GET ALL PENDING LEAVES
    @GetMapping("/leaves/pending")
    public List<Leave> getPendingLeaves() {
        return leaveService.getPendingLeaves();
    }

    // APPROVE LEAVE
    @PutMapping("/leaves/{id}/approve")
    public Leave approve(@PathVariable Long id) {
        return leaveService.approveLeave(id);
    }

    // REJECT LEAVE
    @PutMapping("/leaves/{id}/reject")
    public Leave reject(@PathVariable Long id,
                        @RequestBody Map<String, String> body) {
        return leaveService.rejectLeave(id, body.get("managerComment"));
    }
}