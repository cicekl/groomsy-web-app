package com.project.groomsy.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.groomsy.model.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment>
        findByClientIdOrderByDateAscTimeAsc(Long clientId);

    List<Appointment>
        findBySalonIdAndDate(Long salonId, LocalDate date);

    List<Appointment>
        findByPetIdAndDate(Long petId, LocalDate date);
    
        boolean existsByServiceId(Long serviceId);

    List<Appointment> findBySalonIdAndDateGreaterThanEqual(
        Long salonId,
        LocalDate date
    );

    List<Appointment> findBySalonIdOrderByDateAscTimeAsc(Long salonId);
    
}
