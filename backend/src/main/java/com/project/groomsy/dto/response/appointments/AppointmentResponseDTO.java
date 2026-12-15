package com.project.groomsy.dto.response.appointments;

import java.time.LocalDate;
import java.time.LocalTime;
import java.math.BigDecimal;

import com.project.groomsy.model.AppointmentStatus;

public record AppointmentResponseDTO(
    Long id,
    Long petId,
    String petName,
    Long salonId,
    String salonName,
    Long serviceId,
    String serviceName,
    BigDecimal price,
    LocalDate date,
    LocalTime time,
    String additionalNote,
    AppointmentStatus status
) {}