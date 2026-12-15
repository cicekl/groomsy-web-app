package com.project.groomsy.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.project.groomsy.model.ServiceProvider;

public interface ServiceProviderRepository
        extends JpaRepository<ServiceProvider, Long> {
}