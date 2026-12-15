package com.project.groomsy.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.groomsy.model.Service;

public interface ServiceRepository extends JpaRepository<Service, Long> {

    List<Service> findBySalonId(Long salonId);
} 
