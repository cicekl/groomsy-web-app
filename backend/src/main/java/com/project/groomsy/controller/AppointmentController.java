package com.project.groomsy.controller;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.project.groomsy.dto.request.appointments.AppointmentRequestDTO;
import com.project.groomsy.dto.response.appointments.AppointmentResponseDTO;
import com.project.groomsy.service.AppointmentService;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(
            AppointmentService appointmentService) {

        this.appointmentService = appointmentService;
    }

    @GetMapping("/client/{clientId}")
    public List<AppointmentResponseDTO> fetchAppointments(
            @PathVariable Long clientId) {

        return appointmentService
            .fetchAppointmentsByClientId(clientId);
    }

    @GetMapping("/available-times")
    public List<LocalTime> getAvailableTimes(
            @RequestParam Long salonId,
            @RequestParam Long serviceId,
            @RequestParam Long petId,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date) {

        return appointmentService.getAvailableTimes(
            salonId,
            serviceId,
            petId,
            date
        );
    }

    @PostMapping("/client/{clientId}")
    public ResponseEntity<AppointmentResponseDTO> saveAppointment(
            @PathVariable Long clientId,
            @Valid @RequestBody AppointmentRequestDTO dto) {

        AppointmentResponseDTO appointment =
            appointmentService.saveAppointment(clientId, dto);

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(appointment);
    }

    @DeleteMapping("/client/{clientId}/{appointmentId}")
    public ResponseEntity<Void> deleteAppointment(
            @PathVariable Long clientId,
            @PathVariable Long appointmentId) {

        appointmentService.deleteAppointmentById(
            clientId,
            appointmentId
        );

        return ResponseEntity.noContent().build();
    }
}