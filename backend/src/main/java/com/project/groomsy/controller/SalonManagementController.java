package com.project.groomsy.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.project.groomsy.service.SalonManagementService;
import com.project.groomsy.dto.request.salons.SalonDTO;
import com.project.groomsy.dto.request.salons.SalonRequestDTO;
import com.project.groomsy.dto.request.services.ServiceDTO;
import com.project.groomsy.dto.request.services.ServiceRequestDTO;
import com.project.groomsy.dto.request.openinghours.OpeningHoursDTO;

@RestController
@RequestMapping("/api/salons")
public class SalonManagementController {

    private final SalonManagementService managementService;

    public SalonManagementController(
            SalonManagementService managementService) {

        this.managementService = managementService;
    }

    @PutMapping("/owner/{ownerId}/{salonId}")
    public SalonDTO updateSalon(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @Valid @RequestBody SalonRequestDTO dto) {

        return managementService.updateSalon(
            ownerId,
            salonId,
            dto
        );
    }

    @PostMapping("/owner/{ownerId}/{salonId}/services")
    public ResponseEntity<ServiceDTO> addService(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @Valid @RequestBody ServiceRequestDTO dto) {

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(managementService.addService(
                ownerId,
                salonId,
                dto
            ));
    }

    @PutMapping("/owner/{ownerId}/{salonId}/services/{serviceId}")
    public ServiceDTO updateService(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @PathVariable Long serviceId,
            @Valid @RequestBody ServiceRequestDTO dto) {

        return managementService.updateService(
            ownerId,
            salonId,
            serviceId,
            dto
        );
    }

    @DeleteMapping("/owner/{ownerId}/{salonId}/services/{serviceId}")
    public ResponseEntity<Void> deleteService(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @PathVariable Long serviceId) {

        managementService.deleteService(
            ownerId,
            salonId,
            serviceId
        );

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{salonId}/opening-hours")
    public List<OpeningHoursDTO> fetchOpeningHours(
            @PathVariable Long salonId) {

        return managementService.fetchOpeningHours(salonId);
    }

    @PutMapping("/owner/{ownerId}/{salonId}/opening-hours")
    public List<OpeningHoursDTO> updateOpeningHours(
            @PathVariable Long ownerId,
            @PathVariable Long salonId,
            @RequestBody List<OpeningHoursDTO> hours) {

        return managementService.updateOpeningHours(
            ownerId,
            salonId,
            hours
        );
    }
}