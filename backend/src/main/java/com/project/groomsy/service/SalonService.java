package com.project.groomsy.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.dto.request.salons.SalonDTO;
import com.project.groomsy.dto.request.salons.SalonRequestDTO;
import com.project.groomsy.dto.request.services.ServiceDTO;
import com.project.groomsy.mapper.SalonMapper;
import com.project.groomsy.model.Employee;
import com.project.groomsy.model.Salon;
import com.project.groomsy.model.ServiceProvider;
import com.project.groomsy.repository.EmployeeRepository;
import com.project.groomsy.repository.SalonRepository;
import com.project.groomsy.repository.ServiceRepository;
import com.project.groomsy.repository.ServiceProviderRepository;

@Service
public class SalonService {

    private final SalonRepository salonRepository;
    private final ServiceRepository serviceRepository;
    private final ServiceProviderRepository serviceProviderRepository;
    private final SalonMapper salonMapper;
    private final EmployeeRepository employeeRepository;

    public SalonService(
            SalonRepository salonRepository,
            ServiceRepository serviceRepository,
            ServiceProviderRepository serviceProviderRepository,
            SalonMapper salonMapper,
            EmployeeRepository employeeRepository) {

        this.salonRepository = salonRepository;
        this.serviceRepository = serviceRepository;
        this.serviceProviderRepository = serviceProviderRepository;
        this.salonMapper = salonMapper;
        this.employeeRepository = employeeRepository;
    }

    @Transactional(readOnly = true)
    public SalonDTO fetchSalonByEmployeeId(Long employeeId) {

        Employee employee = employeeRepository.findById(employeeId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Zaposlenik nije pronađen."
            ));

        return salonMapper.toDTO(employee.getSalon());
    }

    @Transactional(readOnly = true)
    public List<SalonDTO> fetchSalons() {

        return salonRepository.findAll()
            .stream()
            .map(salonMapper::toDTO)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<SalonDTO> fetchSalonsByOwnerId(Long ownerId) {

        if (!serviceProviderRepository.existsById(ownerId)) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Vlasnik salona nije pronađen."
            );
        }

        return salonRepository.findByOwnerId(ownerId)
            .stream()
            .map(salonMapper::toDTO)
            .toList();
    }

    @Transactional
    public SalonDTO saveSalon(
            Long ownerId,
            SalonRequestDTO dto) {

        ServiceProvider owner = serviceProviderRepository
            .findById(ownerId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Vlasnik salona nije pronađen."
            ));

        Salon salon = salonMapper.toEntity(dto, owner);

        Salon savedSalon = salonRepository.save(salon);

        return salonMapper.toDTO(savedSalon);
    }

    public List<ServiceDTO> fetchServicesBySalonId(Long salonId) {

        if (!salonRepository.existsById(salonId)) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon not found."
            );
        }

        return serviceRepository.findBySalonId(salonId)
            .stream()
            .map(service -> new ServiceDTO(
                service.getId(),
                service.getName(),
                service.getShortDescription(),
                service.getPrice(),
                service.getDuration()
            ))
            .toList();
    }
}