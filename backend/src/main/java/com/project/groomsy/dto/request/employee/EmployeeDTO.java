package com.project.groomsy.dto.request.employee;

public record EmployeeDTO(
    Long id,
    String firstName,
    String lastName,
    String email,
    Long salonId
) {}