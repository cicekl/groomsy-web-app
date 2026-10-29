package com.project.groomsy.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.groomsy.model.Pet;

public interface PetRepository extends JpaRepository<Pet, Long>{

}
