package com.project.groomsy.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.groomsy.service.SalonService;
import com.project.groomsy.dto.request.salons.SalonDTO;
import com.project.groomsy.dto.request.salons.SalonRequestDTO;
import com.project.groomsy.dto.request.services.ServiceDTO;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/salons")
public class SalonController {

    private final SalonService salonService;

    public SalonController(SalonService salonService) {
        this.salonService = salonService;
    }

    @GetMapping
    public List<SalonDTO> fetchSalons() {

        return salonService.fetchSalons();
    }

    @GetMapping("/owner/{ownerId}")
    public List<SalonDTO> fetchOwnerSalons(
            @PathVariable Long ownerId) {

        return salonService.fetchSalonsByOwnerId(ownerId);
    }

    @GetMapping("/employee/{employeeId}")
    public SalonDTO fetchEmployeeSalon(
            @PathVariable Long employeeId) {

        return salonService.fetchSalonByEmployeeId(employeeId);
    }

    @PostMapping("/owner/{ownerId}")
    public ResponseEntity<SalonDTO> addSalon(
            @PathVariable Long ownerId,
            @Valid @RequestBody SalonRequestDTO dto) {

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(salonService.saveSalon(ownerId, dto));
    }

    @GetMapping("/{salonId}/services")
    public List<ServiceDTO> fetchServices(
            @PathVariable Long salonId) {

        return salonService.fetchServicesBySalonId(salonId);
    }
}