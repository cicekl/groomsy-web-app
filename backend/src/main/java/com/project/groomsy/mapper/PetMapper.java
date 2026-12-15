package com.project.groomsy.mapper;

import org.springframework.stereotype.Component;

import com.project.groomsy.dto.request.pets.PetDTO;
import com.project.groomsy.model.Client;
import com.project.groomsy.model.Pet;

@Component
public class PetMapper {

    public Pet toEntity(PetDTO dto, Client client) {

        return new Pet(
            dto.getPetName(),
            dto.getPetBreed(),
            dto.getPetSize(),
            client
        );
    }

    public PetDTO toDTO(Pet pet) {

        return new PetDTO(
            pet.getId(),
            pet.getPetName(),
            pet.getPetBreed(),
            pet.getPetSize()
        );
    }
}