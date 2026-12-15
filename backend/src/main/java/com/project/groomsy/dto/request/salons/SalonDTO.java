package com.project.groomsy.dto.request.salons;

public record SalonDTO(
    Long id,
    String name,
    String description,
    String address,
    String city,
    Integer postalCode
) {}