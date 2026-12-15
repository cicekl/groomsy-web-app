package com.project.groomsy.mapper;

import org.springframework.stereotype.Component;

import com.project.groomsy.dto.request.services.ServiceDTO;
import com.project.groomsy.dto.request.services.ServiceRequestDTO;
import com.project.groomsy.model.Service;
import com.project.groomsy.model.Salon;

@Component
public class ServiceMapper {

    public Service toEntity(
            ServiceRequestDTO dto,
            Salon salon) {

        Service service = new Service();

        service.setSalon(salon);

        updateEntity(service, dto);

        return service;
    }

    public void updateEntity(
            Service service,
            ServiceRequestDTO dto) {

        service.setName(dto.name());
        service.setShortDescription(dto.shortDescription());
        service.setPrice(dto.price());
        service.setDuration(dto.duration());
    }

    public ServiceDTO toDTO(Service service) {

        return new ServiceDTO(
            service.getId(),
            service.getName(),
            service.getShortDescription(),
            service.getPrice(),
            service.getDuration()
        );
    }
}