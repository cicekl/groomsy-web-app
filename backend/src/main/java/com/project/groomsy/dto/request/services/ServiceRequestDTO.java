package com.project.groomsy.dto.request.services;

import java.math.BigDecimal;

import jakarta.validation.constraints.*;

public record ServiceRequestDTO(

    @NotBlank
    @Size(max = 255)
    String name,

    @NotBlank
    @Size(max = 255)
    String shortDescription,

    @NotNull
    @DecimalMin("0.00")
    @Digits(integer = 10, fraction = 2)
    BigDecimal price,

    @NotNull
    @Min(1)
    @Max(1440)
    Integer duration

) {}