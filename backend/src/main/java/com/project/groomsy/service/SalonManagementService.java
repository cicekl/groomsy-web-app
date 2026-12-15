package com.project.groomsy.service;

import java.util.List;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.model.Address;
import com.project.groomsy.model.Salon;
import com.project.groomsy.model.OpeningHours;
import com.project.groomsy.model.Appointment;
import com.project.groomsy.model.AppointmentStatus;
import com.project.groomsy.repository.SalonRepository;
import com.project.groomsy.repository.ServiceRepository;
import com.project.groomsy.repository.OpeningHoursRepository;
import com.project.groomsy.repository.AppointmentRepository;

import com.project.groomsy.mapper.SalonMapper;
import com.project.groomsy.mapper.ServiceMapper;
import com.project.groomsy.mapper.OpeningHoursMapper;

import com.project.groomsy.dto.request.salons.SalonDTO;
import com.project.groomsy.dto.request.salons.SalonRequestDTO;
import com.project.groomsy.dto.request.services.ServiceDTO;
import com.project.groomsy.dto.request.services.ServiceRequestDTO;
import com.project.groomsy.dto.request.openinghours.OpeningHoursDTO;

@Service
public class SalonManagementService {

    private final SalonRepository salonRepository;
    private final ServiceRepository serviceRepository;
    private final OpeningHoursRepository openingHoursRepository;
    private final AppointmentRepository appointmentRepository;

    private final SalonMapper salonMapper;
    private final ServiceMapper serviceMapper;
    private final OpeningHoursMapper openingHoursMapper;

    public SalonManagementService(
            SalonRepository salonRepository,
            ServiceRepository serviceRepository,
            OpeningHoursRepository openingHoursRepository,
            AppointmentRepository appointmentRepository,
            SalonMapper salonMapper,
            ServiceMapper serviceMapper,
            OpeningHoursMapper openingHoursMapper) {

        this.salonRepository = salonRepository;
        this.serviceRepository = serviceRepository;
        this.openingHoursRepository = openingHoursRepository;
        this.appointmentRepository = appointmentRepository;
        this.salonMapper = salonMapper;
        this.serviceMapper = serviceMapper;
        this.openingHoursMapper = openingHoursMapper;
    }

    private Salon findOwnedSalon(Long ownerId, Long salonId) {

        Salon salon = salonRepository.findByIdForUpdate(salonId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon nije pronađen."
            ));

        if (salon.getOwner() == null ||
            !salon.getOwner().getId().equals(ownerId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Salon ne pripada ovom vlasniku."
            );
        }

        return salon;
    }

    private com.project.groomsy.model.Service findSalonService(
            Long salonId,
            Long serviceId) {

        var service = serviceRepository.findById(serviceId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Usluga nije pronađena."
            ));

        if (!service.getSalon().getId().equals(salonId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Usluga ne pripada ovom salonu."
            );
        }

        return service;
    }

    @Transactional
    public SalonDTO updateSalon(
            Long ownerId,
            Long salonId,
            SalonRequestDTO dto) {

        Salon salon = findOwnedSalon(ownerId, salonId);

        salonMapper.updateEntity(salon, dto);

        return salonMapper.toDTO(
            salonRepository.save(salon)
        );
    }

    @Transactional
    public ServiceDTO addService(
            Long ownerId,
            Long salonId,
            ServiceRequestDTO dto) {

        Salon salon = findOwnedSalon(ownerId, salonId);

        var service = serviceMapper.toEntity(dto, salon);

        return serviceMapper.toDTO(
            serviceRepository.save(service)
        );
    }

    @Transactional
    public ServiceDTO updateService(
            Long ownerId,
            Long salonId,
            Long serviceId,
            ServiceRequestDTO dto) {

        findOwnedSalon(ownerId, salonId);

        var service = findSalonService(salonId, serviceId);

        boolean priceChanged =
            service.getPrice().compareTo(dto.price()) != 0;

        boolean durationChanged =
            !service.getDuration().equals(dto.duration());

        if ((priceChanged || durationChanged) &&
            appointmentRepository.existsByServiceId(serviceId)) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Usluga ima rezervacije. Cijenu i trajanje nije moguće mijenjati."
            );
        }

        serviceMapper.updateEntity(service, dto);

        return serviceMapper.toDTO(
            serviceRepository.save(service)
        );
    }

    @Transactional
    public void deleteService(
            Long ownerId,
            Long salonId,
            Long serviceId) {

        findOwnedSalon(ownerId, salonId);

        var service = findSalonService(salonId, serviceId);

        if (appointmentRepository.existsByServiceId(serviceId)) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Uslugu nije moguće obrisati jer ima rezervacije."
            );
        }

        serviceRepository.delete(service);
    }

    @Transactional(readOnly = true)
    public List<OpeningHoursDTO> fetchOpeningHours(
            Long salonId) {

        if (!salonRepository.existsById(salonId)) {

            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon nije pronađen."
            );
        }

        return openingHoursRepository.findBySalonId(salonId)
            .stream()
            .map(openingHoursMapper::toDTO)
            .toList();
    }

    @Transactional
    public List<OpeningHoursDTO> updateOpeningHours(
            Long ownerId,
            Long salonId,
            List<OpeningHoursDTO> hours) {

        Salon salon = findOwnedSalon(ownerId, salonId);

        if (hours == null || hours.size() != 7 ||
            hours.stream().anyMatch(day ->
                day == null ||
                day.dayOfWeek() == null ||
                day.closed() == null
            ) ||
            hours.stream()
                .map(OpeningHoursDTO::dayOfWeek)
                .distinct()
                .count() != 7) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Potrebno je definirati svih sedam dana."
            );
        }

        for (OpeningHoursDTO day : hours) {

            if (!day.closed() &&
                (day.openTime() == null ||
                 day.closeTime() == null ||
                 !day.closeTime().isAfter(day.openTime()))) {

                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Radno vrijeme nije ispravno."
                );
            }
        }

        List<Appointment> appointments =
            appointmentRepository
                .findBySalonIdAndDateGreaterThanEqual(
                    salonId,
                    LocalDate.now()
                );

        for (Appointment appointment : appointments) {

    if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
        continue;
    }

    if (appointment.getDate().equals(LocalDate.now()) &&
        appointment.getTime().isBefore(LocalTime.now())) {
        continue;
    }

    OpeningHoursDTO day = hours.stream()
        .filter(item ->
            item.dayOfWeek() ==
            appointment.getDate().getDayOfWeek()
        )
        .findFirst()
        .orElseThrow();

    LocalTime appointmentEnd = appointment.getTime()
        .plusMinutes(
            appointment.getService().getDuration()
        );

    if (day.closed() ||
        appointment.getTime().isBefore(day.openTime()) ||
        appointmentEnd.isAfter(day.closeTime())) {

        throw new ResponseStatusException(
            HttpStatus.CONFLICT,
            "Novo radno vrijeme nije usklađeno s postojećim rezervacijama."
        );
    }
}

        for (OpeningHoursDTO dto : hours) {

            OpeningHours existing = openingHoursRepository
                .findBySalonIdAndDayOfWeek(
                    salonId,
                    dto.dayOfWeek()
                )
                .orElseGet(OpeningHours::new);

            existing.setSalon(salon);

            openingHoursMapper.updateEntity(existing, dto);

            openingHoursRepository.save(existing);
        }

        return fetchOpeningHours(salonId);
    }
}