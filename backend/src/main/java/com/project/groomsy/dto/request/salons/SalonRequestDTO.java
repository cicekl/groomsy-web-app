package com.project.groomsy.dto.request.salons;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Size;

public record SalonRequestDTO(

    @NotBlank
    @Size(max = 255)
    String name,

    @NotBlank
    @Size(max = 255)
    String description,

    @NotBlank
    @Size(max = 255)
    String address,

    @NotBlank
    @Size(max = 255)
    String city,

    @NotNull
    @Min(10000)
    @Max(99999)
    Integer postalCode

) {} 