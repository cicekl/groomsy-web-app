package com.project.groomsy.dto.request.appointments;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalTime;

import com.project.groomsy.model.AppointmentStatus;

public record SalonAppointmentDTO(

    Long id,
    String petName,
    String petBreed,
    String petSize,
    String clientName,
    String serviceName,
    BigDecimal price,
    LocalDate date,
    LocalTime time,
    String additionalNote,
    AppointmentStatus status

) {}