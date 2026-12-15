package com.project.groomsy.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.dto.request.appointments.AppointmentRequestDTO;
import com.project.groomsy.dto.response.appointments.AppointmentResponseDTO;
import com.project.groomsy.mapper.AppointmentMapper;
import com.project.groomsy.model.Appointment;
import com.project.groomsy.model.AppointmentStatus;
import com.project.groomsy.model.Client;
import com.project.groomsy.model.Pet;
import com.project.groomsy.model.Salon;
import com.project.groomsy.model.OpeningHours;

import com.project.groomsy.repository.AppointmentRepository;
import com.project.groomsy.repository.ClientRepository;
import com.project.groomsy.repository.PetRepository;
import com.project.groomsy.repository.SalonRepository;
import com.project.groomsy.repository.ServiceRepository;
import com.project.groomsy.repository.OpeningHoursRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final ClientRepository clientRepository;
    private final PetRepository petRepository;
    private final SalonRepository salonRepository;
    private final ServiceRepository serviceRepository;
    private final OpeningHoursRepository openingHoursRepository;
    private final AppointmentMapper appointmentMapper;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            ClientRepository clientRepository,
            PetRepository petRepository,
            SalonRepository salonRepository,
            ServiceRepository serviceRepository,
            OpeningHoursRepository openingHoursRepository,
            AppointmentMapper appointmentMapper) {

        this.appointmentRepository = appointmentRepository;
        this.clientRepository = clientRepository;
        this.petRepository = petRepository;
        this.salonRepository = salonRepository;
        this.serviceRepository = serviceRepository;
        this.openingHoursRepository = openingHoursRepository;
        this.appointmentMapper = appointmentMapper;
    }


    @Transactional(readOnly = true)
    public List<AppointmentResponseDTO> fetchAppointmentsByClientId(
            Long clientId) {

        if (!clientRepository.existsById(clientId)) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Client not found."
            );
        }

        return appointmentRepository
            .findByClientIdOrderByDateAscTimeAsc(clientId)
            .stream()
            .map(appointmentMapper::toDTO)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<LocalTime> getAvailableTimes(
            Long salonId,
            Long serviceId,
            Long petId,
            LocalDate date) {

        if (date.isBefore(LocalDate.now())) {
            return List.of();
        }

        if (!salonRepository.existsById(salonId)) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon not found."
            );
        }

        if (!petRepository.existsById(petId)) {
            throw new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Pet not found."
            );
        }

        com.project.groomsy.model.Service selectedService =
            serviceRepository.findById(serviceId)
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Service not found."
                ));

        if (selectedService.getSalon() == null ||
                !selectedService.getSalon().getId().equals(salonId)) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Service does not belong to this salon."
            );
        }

        Integer duration = selectedService.getDuration();

        if (duration == null || duration <= 0) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid service duration."
            );
        }

        OpeningHours openingHours = openingHoursRepository
            .findBySalonIdAndDayOfWeek(
                salonId,
                date.getDayOfWeek()
            )
            .orElse(null);

        if (openingHours == null ||
                openingHours.isClosed() ||
                openingHours.getOpenTime() == null ||
                openingHours.getCloseTime() == null) {

            return List.of();
        }

        List<Appointment> salonAppointments = appointmentRepository
            .findBySalonIdAndDate(salonId, date)
            .stream()
            .filter(appointment ->
                appointment.getStatus() != AppointmentStatus.CANCELLED
            )
            .toList();

        List<Appointment> petAppointments = appointmentRepository
            .findByPetIdAndDate(petId, date)
            .stream()
            .filter(appointment ->
                appointment.getStatus() != AppointmentStatus.CANCELLED
            )
            .toList();

        List<LocalTime> availableTimes = new ArrayList<>();

        LocalDateTime start = date.atTime(
            openingHours.getOpenTime()
        );

        LocalDateTime closingTime = date.atTime(
            openingHours.getCloseTime()
        );

        while (!start.plusMinutes(duration).isAfter(closingTime)) {

            LocalDateTime end = start.plusMinutes(duration);

            boolean salonOccupied = overlaps(
                start, end, salonAppointments
            );

            boolean petOccupied = overlaps(
                start, end, petAppointments
            );

            boolean isFuture = start.isAfter(
                LocalDateTime.now()
            );

            if (!salonOccupied && !petOccupied && isFuture) {
                availableTimes.add(start.toLocalTime());
            }

            start = start.plusMinutes(30);
        }

        return availableTimes;
    }


    private boolean overlaps(
            LocalDateTime start,
            LocalDateTime end,
            List<Appointment> appointments) {

        for (Appointment appointment : appointments) {

            LocalDateTime existingStart =
                appointment.getDate().atTime(
                    appointment.getTime()
                );

            LocalDateTime existingEnd =
                existingStart.plusMinutes(
                    appointment.getService().getDuration()
                );

            if (start.isBefore(existingEnd) &&
                    end.isAfter(existingStart)) {

                return true;
            }
        }

        return false;
    }


    @Transactional
    public AppointmentResponseDTO saveAppointment(
            Long clientId,
            AppointmentRequestDTO dto) {

        Salon salon = salonRepository
            .findByIdForUpdate(dto.getSalonId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon not found."
            ));

        Pet pet = petRepository
            .findByIdForUpdate(dto.getPetId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Pet not found."
            ));

        Client client = clientRepository.findById(clientId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Client not found."
            ));

        if (pet.getClient() == null ||
                !pet.getClient().getId().equals(clientId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Pet does not belong to this client."
            );
        }

        com.project.groomsy.model.Service selectedService =
            serviceRepository.findById(dto.getServiceId())
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Service not found."
                ));

        List<LocalTime> availableTimes = getAvailableTimes(
            dto.getSalonId(),
            dto.getServiceId(),
            dto.getPetId(),
            dto.getDate()
        );

        if (!availableTimes.contains(dto.getTime())) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Selected appointment is not available."
            );
        }
        Appointment appointment = appointmentMapper.toEntity(
            dto,
            client,
            pet,
            salon,
            selectedService
        );

        Appointment savedAppointment =
            appointmentRepository.save(appointment);

        return appointmentMapper.toDTO(savedAppointment);
    }
    @Transactional
    public void deleteAppointmentById(
            Long clientId,
            Long appointmentId) {

        Appointment appointment =
            appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Appointment not found."
                ));

        if (!appointment.getClient().getId().equals(clientId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Appointment does not belong to this client."
            );
        }

        LocalDateTime appointmentDateTime =
            appointment.getDate().atTime(
                appointment.getTime()
            );

        if (!appointmentDateTime.isAfter(LocalDateTime.now())) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Past appointments cannot be cancelled."
            );
        }

        if (appointment.getStatus() != AppointmentStatus.SCHEDULED) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Rezervaciju nije moguće otkazati."
            );
        }

        appointment.setStatus(AppointmentStatus.CANCELLED);

        appointmentRepository.save(appointment);
    }
}