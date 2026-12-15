package com.project.groomsy.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.groomsy.model.Client;

public interface ClientRepository extends JpaRepository<Client, Long>{
    
}
