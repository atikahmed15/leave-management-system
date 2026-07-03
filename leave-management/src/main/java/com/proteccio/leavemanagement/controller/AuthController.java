//package com.proteccio.leavemanagement.controller;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.web.bind.annotation.*;
//
//import com.proteccio.leavemanagement.dto.LoginRequest;
//import com.proteccio.leavemanagement.dto.LoginResponse;
//import com.proteccio.leavemanagement.service.EmployeeService;
//
//@RestController
//@RequestMapping("/employees")
//@CrossOrigin(origins = "http://localhost:5173")
//public class AuthController {
//
//    @Autowired
//    private EmployeeService employeeService;
//
//    @PostMapping("/login")
//    public LoginResponse login(@RequestBody LoginRequest request) {
//
//        return employeeService.login(
//                request.getEmail(),
//                request.getPassword());
//    }
//}