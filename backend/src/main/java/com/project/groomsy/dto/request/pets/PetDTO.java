package com.project.groomsy.dto.request.pets;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class PetDTO {

    private Long id;

    @NotBlank
    private String petName;

    @NotBlank
    private String petBreed;

    @NotBlank
    @Pattern(regexp = "SMALL|MEDIUM|LARGE")
    private String petSize;

    public PetDTO() {}

    public PetDTO(Long id, String petName, String petBreed, String petSize) {
        this.id = id;
        this.petName = petName;
        this.petBreed = petBreed;
        this.petSize = petSize;
    }

    public Long getId() {
        return id;
    }

    public String getPetName() {
        return petName;
    }

    public void setPetName(String petName) {
        this.petName = petName;
    }

    public String getPetBreed() {
        return petBreed;
    }

    public void setPetBreed(String petBreed) {
        this.petBreed = petBreed;
    }

    public String getPetSize() {
        return petSize;
    }

    public void setPetSize(String petSize) {
        this.petSize = petSize;
    }
}