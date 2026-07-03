package com.proteccio.leavemanagement.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.proteccio.leavemanagement.entity.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    // Login
    Optional<Employee> findByEmail(String email);

    // Search by Name
    List<Employee> findByNameContainingIgnoreCase(String name);

    // Search by Department
    List<Employee> findByDepartmentContainingIgnoreCase(String department);

    // Search by Role
    List<Employee> findByRoleContainingIgnoreCase(String role);
}