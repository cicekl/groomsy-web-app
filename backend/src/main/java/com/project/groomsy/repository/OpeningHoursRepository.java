package com.project.groomsy.repository;

import java.time.DayOfWeek;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.groomsy.model.OpeningHours;

public interface OpeningHoursRepository extends JpaRepository<OpeningHours, Long> {

    Optional<OpeningHours> findBySalonIdAndDayOfWeek(Long salonId,DayOfWeek dayOfWeek);

    List<OpeningHours> findBySalonId(Long salonId);
}