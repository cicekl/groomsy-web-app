package com.project.groomsy.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.project.groomsy.dto.request.employee.EmployeeDTO;
import com.project.groomsy.dto.request.employee.EmployeeRequestDTO;
import com.project.groomsy.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(
            EmployeeService employeeService) {

        this.employeeService = employeeService;
    }

    @GetMapping("/owner/{ownerId}/salon/{salonId}")
    public List<EmployeeDTO> fetchEmployees(
            @PathVariable Long ownerId,
            @PathVariable Long salonId) {

        return employeeService.fetchEmployees(
            ownerId,
            salonId
        );
    }

    @GetMapping("/employee/{employeeId}")
    public List<EmployeeDTO> fetchEmployeesByEmployeeId(
            @PathVariable Long employeeId) {

        return employeeService.fetchEmployeesByEmployeeId(
            employeeId
        );
    }

    @PostMapping("/owner/{ownerId}/salon/{salonId}")
    public ResponseEntity<EmployeeDTO> addEmployee(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @Valid @RequestBody EmployeeRequestDTO dto) {

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(employeeService.saveEmployee(
                ownerId,
                salonId,
                dto
            ));
    }

    @DeleteMapping("/owner/{ownerId}/salon/{salonId}/{employeeId}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @PathVariable Long employeeId) {

        employeeService.deleteEmployee(
            ownerId,
            salonId,
            employeeId
        );

        return ResponseEntity.noContent().build();
    }
}