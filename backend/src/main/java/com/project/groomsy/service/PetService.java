package com.project.groomsy.service;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.dto.request.pets.PetDTO;
import com.project.groomsy.mapper.PetMapper;
import com.project.groomsy.model.Client;
import com.project.groomsy.model.Pet;
import com.project.groomsy.repository.ClientRepository;
import com.project.groomsy.repository.PetRepository;

import jakarta.transaction.Transactional;

@Service
public class PetService {

    private final PetRepository petRepository;
    private final ClientRepository clientRepository;
    private final PetMapper petMapper;

    public PetService(PetRepository petRepository, ClientRepository clientRepository, PetMapper petMapper) {
        this.petRepository = petRepository;
        this.clientRepository = clientRepository;
        this.petMapper = petMapper;
    }

    public List<PetDTO> fetchPetsByClientId(Long clientId) {

        if (!clientRepository.existsById(clientId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Client not found."
            );
        }
        return petRepository.findByClientId(clientId).stream().map(petMapper::toDTO).toList();
    }

    public PetDTO savePet(Long clientId, PetDTO dto) {
        Client client = clientRepository.findById(clientId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Client not found."
            ));
        Pet pet = petMapper.toEntity(dto, client);
        Pet savedPet = petRepository.save(pet);
        return petMapper.toDTO(savedPet);
    }

    @Transactional
    public void deletePetById(Long clientId, Long petId) {

        Pet pet = petRepository.findById(petId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Pet not found."
            ));
        if (pet.getClient() == null ||
                !pet.getClient().getId().equals(clientId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Pet does not belong to this client."
            );
        }
        if (pet.getAppointments() != null &&
                !pet.getAppointments().isEmpty()) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Pet has associated appointments."
            );
        }
        petRepository.delete(pet);
    }
}
