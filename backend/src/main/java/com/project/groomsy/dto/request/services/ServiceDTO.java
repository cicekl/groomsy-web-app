package com.project.groomsy.dto.request.services;

import java.math.BigDecimal;

public record ServiceDTO(
    Long id,
    String name,
    String shortDescription,
    BigDecimal price,
    Integer duration
) {}