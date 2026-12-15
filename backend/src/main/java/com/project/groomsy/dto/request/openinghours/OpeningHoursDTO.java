package com.project.groomsy.dto.request.openinghours;

import java.time.DayOfWeek;
import java.time.LocalTime;

import jakarta.validation.constraints.NotNull;

public record OpeningHoursDTO(

    @NotNull
    DayOfWeek dayOfWeek,

    LocalTime openTime,

    LocalTime closeTime,

    @NotNull
    Boolean closed

) {}