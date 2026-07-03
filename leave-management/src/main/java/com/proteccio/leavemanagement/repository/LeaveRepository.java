package com.proteccio.leavemanagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.proteccio.leavemanagement.entity.Employee;
import com.proteccio.leavemanagement.entity.Leave;

@Repository
public interface LeaveRepository extends JpaRepository<Leave, Long> {

    List<Leave> findByEmployee(Employee employee);

    List<Leave> findByStatus(String status);

    List<Leave> findByEmployeeAndStatus(Employee employee, String status);

    long countByEmployee(Employee employee);

    long countByEmployeeAndStatus(Employee employee, String status);

    long countByStatus(String status);
}