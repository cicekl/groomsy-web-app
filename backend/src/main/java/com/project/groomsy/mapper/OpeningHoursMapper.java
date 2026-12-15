package com.project.groomsy.mapper;

import org.springframework.stereotype.Component;

import com.project.groomsy.dto.request.openinghours.OpeningHoursDTO;
import com.project.groomsy.model.OpeningHours;

@Component
public class OpeningHoursMapper {

    public OpeningHoursDTO toDTO(OpeningHours hours) {

        return new OpeningHoursDTO(
            hours.getDayOfWeek(),
            hours.getOpenTime(),
            hours.getCloseTime(),
            hours.isClosed()
        );
    }

    public void updateEntity(
            OpeningHours hours,
            OpeningHoursDTO dto) {

        hours.setDayOfWeek(dto.dayOfWeek());
        hours.setClosed(dto.closed());

        hours.setOpenTime(
            dto.closed() ? null : dto.openTime()
        );

        hours.setCloseTime(
            dto.closed() ? null : dto.closeTime()
        );
    }
}