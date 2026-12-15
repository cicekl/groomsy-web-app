package com.project.groomsy.service;

import java.util.List;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.model.Appointment;
import com.project.groomsy.model.AppointmentStatus;
import com.project.groomsy.model.Employee;
import com.project.groomsy.model.Salon;

import com.project.groomsy.repository.AppointmentRepository;
import com.project.groomsy.repository.EmployeeRepository;
import com.project.groomsy.repository.SalonRepository;

import com.project.groomsy.mapper.AppointmentMapper;
import com.project.groomsy.dto.request.appointments.SalonAppointmentDTO;

@Service
public class SalonAppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final SalonRepository salonRepository;
    private final AppointmentMapper appointmentMapper;
    private final EmployeeRepository employeeRepository;

    public SalonAppointmentService(
            AppointmentRepository appointmentRepository,
            SalonRepository salonRepository,
            AppointmentMapper appointmentMapper,
            EmployeeRepository employeeRepository) {

        this.appointmentRepository = appointmentRepository;
        this.salonRepository = salonRepository;
        this.appointmentMapper = appointmentMapper;
        this.employeeRepository = employeeRepository;
    }

    private void checkOwner(Salon salon, Long ownerId) {

        if (salon.getOwner() == null ||
            !salon.getOwner().getId().equals(ownerId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Salon ne pripada ovom vlasniku."
            );
        }
    }

    @Transactional(readOnly = true)
    public List<SalonAppointmentDTO> fetchEmployeeAppointments(
        Long employeeId) {

    Employee employee = employeeRepository.findById(employeeId)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Zaposlenik nije pronađen."
        ));

    return appointmentRepository
        .findBySalonIdOrderByDateAscTimeAsc(
            employee.getSalon().getId()
        )
        .stream()
        .map(appointmentMapper::toSalonDTO)
    
        .toList();
    }

    @Transactional
    public SalonAppointmentDTO updateEmployeeAppointmentStatus(
            Long employeeId,
            Long appointmentId,
            AppointmentStatus status) {

        Employee employee = employeeRepository.findById(employeeId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Zaposlenik nije pronađen."
            ));

        Salon salon = employee.getSalon();

        return updateStatus(
            salon.getOwner().getId(),
            salon.getId(),
            appointmentId,
            status
        );
    }

    @Transactional(readOnly = true)
    public List<SalonAppointmentDTO> fetchAppointments(
            Long ownerId,
            Long salonId) {

        Salon salon = salonRepository.findById(salonId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon nije pronađen."
            ));

        checkOwner(salon, ownerId);

        return appointmentRepository
            .findBySalonIdOrderByDateAscTimeAsc(salonId)
            .stream()
            .map(appointmentMapper::toSalonDTO)
            .toList();
    }

    @Transactional
    public SalonAppointmentDTO updateStatus(
            Long ownerId,
            Long salonId,
            Long appointmentId,
            AppointmentStatus status) {

        Salon salon = salonRepository.findByIdForUpdate(salonId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon nije pronađen."
            ));

        checkOwner(salon, ownerId);

        Appointment appointment = appointmentRepository
            .findById(appointmentId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Rezervacija nije pronađena."
            ));

        if (!appointment.getSalon().getId().equals(salonId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Rezervacija ne pripada ovom salonu."
            );
        }

        if (appointment.getStatus() != AppointmentStatus.SCHEDULED) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Rezervacija je već završena ili otkazana."
            );
        }

        if (status != AppointmentStatus.COMPLETED &&
            status != AppointmentStatus.CANCELLED) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Neispravan status rezervacije."
            );
        }

        LocalDateTime appointmentStart = LocalDateTime.of(
            appointment.getDate(),
            appointment.getTime()
        );

        LocalDateTime appointmentEnd = appointmentStart
            .plusMinutes(appointment.getService().getDuration());

        if (status == AppointmentStatus.COMPLETED &&
            LocalDateTime.now().isBefore(appointmentEnd)) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Termin još nije završio."
            );
        }

        appointment.setStatus(status);

        return appointmentMapper.toSalonDTO(
            appointmentRepository.save(appointment)
        );
    }
}