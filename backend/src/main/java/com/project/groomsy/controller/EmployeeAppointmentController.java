package com.project.groomsy.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.project.groomsy.service.SalonAppointmentService;
import com.project.groomsy.model.AppointmentStatus;
import com.project.groomsy.dto.request.appointments.SalonAppointmentDTO;

@RestController
@RequestMapping("/api/appointments/employee")
public class EmployeeAppointmentController {

    private final SalonAppointmentService appointmentService;

    public EmployeeAppointmentController(
            SalonAppointmentService appointmentService) {

        this.appointmentService = appointmentService;
    }

    @GetMapping("/{employeeId}")
    public List<SalonAppointmentDTO> fetchAppointments(
            @PathVariable Long employeeId) {

        return appointmentService.fetchEmployeeAppointments(
            employeeId
        );
    }

    @PutMapping("/{employeeId}/{appointmentId}/status")
    public SalonAppointmentDTO updateStatus(
            @PathVariable Long employeeId,
            @PathVariable Long appointmentId,
            @RequestParam AppointmentStatus status) {

        return appointmentService.updateEmployeeAppointmentStatus(
            employeeId,
            appointmentId,
            status
        );
    }
}