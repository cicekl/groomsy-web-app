package com.project.groomsy.model;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;

@Entity 
public class Client extends User{
    
    @OneToMany (mappedBy = "client")
    private List<Pet> pets;

    @OneToMany (mappedBy = "client")
    private List<Appointment> appointments;
    
    protected Client ()   {        
    super();
    }

     public Client(String firstName, String lastName, String email,
                  String phoneNumber, String password) {
        super(firstName, lastName, email, phoneNumber, UserRole.CLIENT, password);
    }

    public List<Pet> getPets() {
        return pets;
    }

    public void setPets(List<Pet> pets) {
        this.pets = pets;
    }

    public List<Appointment> getAppointments() {
        return appointments;
    }

    public void setAppointments(List<Appointment> appointments) {
        this.appointments = appointments;
    }

    
}
