package com.project.groomsy.model;

import java.util.List;

import jakarta.persistence.Entity;
import jakarta.persistence.OneToMany;

@Entity 
public class ServiceProvider extends User {
    @OneToMany (mappedBy = "owner")
    private List<Salon> salons;

    protected ServiceProvider(){
        super();
    }

    public ServiceProvider(String firstName, String lastName, String email, String phoneNumber, String password) {
        super(firstName, lastName, email, phoneNumber, UserRole.SERVICE_PROVIDER, password);
    }

     public List<Salon> getSalons() {
        return salons;
    }

    public void setSalons(List<Salon> salons) {
        this.salons = salons;
    }
}
