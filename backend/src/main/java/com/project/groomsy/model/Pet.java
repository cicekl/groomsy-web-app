package com.project.groomsy.model;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity 
public class Pet {
    
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String petName;
    private String petBreed;
    private String petSize;
    @ManyToOne 
    @JoinColumn (name = "client_id")
    private Client client;

    @OneToMany (mappedBy = "pet")
    private List<Appointment> appointments;

    protected Pet() {}

    public Pet(String petName, String petBreed, String petSize, Client client) {
    this.petName = petName;
    this.petBreed = petBreed;
    this.petSize = petSize;
    this.client = client;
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

    public Client getClient() {
        return client;
    }

    public void setClient(Client client) {
        this.client = client;
    }

    public List<Appointment> getAppointments() {
        return appointments;
    }

    public void setAppointments(List<Appointment> appointments) {
        this.appointments = appointments;
    }
    
    
}
