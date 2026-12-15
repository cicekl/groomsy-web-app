package com.project.groomsy.mapper;

import org.springframework.stereotype.Component;

import com.project.groomsy.dto.request.employee.EmployeeDTO;
import com.project.groomsy.dto.request.employee.EmployeeRequestDTO;
import com.project.groomsy.model.Employee;
import com.project.groomsy.model.Salon;

@Component
public class EmployeeMapper {

    public Employee toEntity(
            EmployeeRequestDTO dto,
            String encodedPassword,
            Salon salon) {

        return new Employee(
            dto.firstName(),
            dto.lastName(),
            dto.email(),
            dto.phoneNumber(),
            encodedPassword,
            salon
        );
    }

    public EmployeeDTO toDTO(Employee employee) {

        return new EmployeeDTO(
            employee.getId(),
            employee.getFirstName(),
            employee.getLastName(),
            employee.getEmail(),
            employee.getSalon().getId()
        );
    }
}