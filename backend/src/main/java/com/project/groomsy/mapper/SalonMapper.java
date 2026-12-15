package com.project.groomsy.mapper;

import org.springframework.stereotype.Component;

import com.project.groomsy.dto.request.salons.SalonDTO;
import com.project.groomsy.dto.request.salons.SalonRequestDTO;
import com.project.groomsy.model.Address;
import com.project.groomsy.model.Salon;
import com.project.groomsy.model.ServiceProvider;

@Component
public class SalonMapper {

    public Salon toEntity(
            SalonRequestDTO dto,
            ServiceProvider owner) {

        Address address = new Address();

        address.setAddress(dto.address());
        address.setCity(dto.city());
        address.setPostalCode(dto.postalCode());

        Salon salon = new Salon();

        salon.setName(dto.name());
        salon.setDescription(dto.description());
        salon.setAddress(address);
        salon.setOwner(owner);

        return salon;
    }

    public SalonDTO toDTO(Salon salon) {

        Address address = salon.getAddress();

        return new SalonDTO(
            salon.getId(),
            salon.getName(),
            salon.getDescription(),
            address != null ? address.getAddress() : null,
            address != null ? address.getCity() : null,
            address != null ? address.getPostalCode() : null
        );
    }

    public void updateEntity(
        Salon salon,
        SalonRequestDTO dto) {

    salon.setName(dto.name());
    salon.setDescription(dto.description());

    Address address = salon.getAddress();

    if (address == null) {
        address = new Address();
        salon.setAddress(address);
    }

    address.setAddress(dto.address());
    address.setCity(dto.city());
    address.setPostalCode(dto.postalCode());
}
}