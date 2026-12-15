package com.project.groomsy.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.project.groomsy.service.SalonAppointmentService;
import com.project.groomsy.model.AppointmentStatus;
import com.project.groomsy.dto.request.appointments.SalonAppointmentDTO;

@RestController
@RequestMapping("/api/appointments/owner")
public class SalonAppointmentController {

    private final SalonAppointmentService appointmentService;

    public SalonAppointmentController(
            SalonAppointmentService appointmentService) {

        this.appointmentService = appointmentService;
    }

    @GetMapping("/{ownerId}/salon/{salonId}")
    public List<SalonAppointmentDTO> fetchAppointments(
            @PathVariable Long ownerId,
            @PathVariable Long salonId) {

        return appointmentService.fetchAppointments(
            ownerId,
            salonId
        );
    }

    @PutMapping("/{ownerId}/salon/{salonId}/{appointmentId}/status")
    public SalonAppointmentDTO updateStatus(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @PathVariable Long appointmentId,
            @RequestParam AppointmentStatus status) {

        return appointmentService.updateStatus(
            ownerId,
            salonId,
            appointmentId,
            status
        );
    }
}