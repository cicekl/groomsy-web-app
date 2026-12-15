package com.project.groomsy.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.project.groomsy.model.Salon;

import jakarta.persistence.LockModeType;

public interface SalonRepository extends JpaRepository<Salon, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM Salon s WHERE s.id = :id")
    Optional<Salon> findByIdForUpdate(@Param("id") Long id);

    List<Salon> findByOwnerId(Long ownerId);
}