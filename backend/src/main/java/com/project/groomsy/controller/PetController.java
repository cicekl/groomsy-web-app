package com.project.groomsy.controller;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.groomsy.dto.request.pets.PetDTO;
import com.project.groomsy.service.PetService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/pets")
public class PetController {

    private final PetService petService;

    public PetController(PetService petService) {
        this.petService = petService;
    }

    @GetMapping("/client/{clientId}")
    public List<PetDTO> fetchPetsByClientId(
            @PathVariable Long clientId) {

        return petService.fetchPetsByClientId(clientId);
    }

    @PostMapping("/client/{clientId}")
    public ResponseEntity<PetDTO> savePet(@PathVariable Long clientId, @Valid @RequestBody PetDTO dto) {
        PetDTO savedPet = petService.savePet(clientId, dto);
        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(savedPet);
    }

    @DeleteMapping("/client/{clientId}/{petId}")
    public ResponseEntity<Void> deletePetById(
            @PathVariable Long clientId,
            @PathVariable Long petId) {

        petService.deletePetById(clientId, petId);

        return ResponseEntity.noContent().build();
    }
}