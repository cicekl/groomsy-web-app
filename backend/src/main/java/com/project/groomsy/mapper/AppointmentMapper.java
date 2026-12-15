package com.project.groomsy.mapper;

import com.project.groomsy.model.Service;
import org.springframework.stereotype.Component;

import com.project.groomsy.dto.request.appointments.AppointmentRequestDTO;
import com.project.groomsy.dto.request.appointments.SalonAppointmentDTO;
import com.project.groomsy.dto.response.appointments.AppointmentResponseDTO;
import com.project.groomsy.model.Appointment;
import com.project.groomsy.model.AppointmentStatus;
import com.project.groomsy.model.Client;
import com.project.groomsy.model.Pet;
import com.project.groomsy.model.Salon;

@Component
public class AppointmentMapper {

    public Appointment toEntity(
            AppointmentRequestDTO dto,
            Client client,
            Pet pet,
            Salon salon,
            Service service) {

        Appointment appointment = new Appointment();

        appointment.setClient(client);
        appointment.setPet(pet);
        appointment.setSalon(salon);
        appointment.setService(service);
        appointment.setDate(dto.getDate());
        appointment.setTime(dto.getTime());
        appointment.setAdditionalNote(dto.getAdditionalNote());
        appointment.setStatus(AppointmentStatus.SCHEDULED);

        return appointment;
    }

    public AppointmentResponseDTO toDTO(Appointment appointment) {

        return new AppointmentResponseDTO(
            appointment.getId(),
            appointment.getPet().getId(),
            appointment.getPet().getPetName(),
            appointment.getSalon().getId(),
            appointment.getSalon().getName(),
            appointment.getService().getId(),
            appointment.getService().getName(),
            appointment.getService().getPrice(),
            appointment.getDate(),
            appointment.getTime(),
            appointment.getAdditionalNote(),
            appointment.getStatus()
        );
    }

    public SalonAppointmentDTO toSalonDTO(Appointment appointment) {

        return new SalonAppointmentDTO(
            appointment.getId(),
            appointment.getPet().getPetName(),
            appointment.getPet().getPetBreed(),
            appointment.getPet().getPetSize(),
            appointment.getClient().getFirstName() + " " +
                appointment.getClient().getLastName(),
            appointment.getService().getName(),
            appointment.getService().getPrice(),
            appointment.getDate(),
            appointment.getTime(),
            appointment.getAdditionalNote(),
            appointment.getStatus()
        );
    }
}