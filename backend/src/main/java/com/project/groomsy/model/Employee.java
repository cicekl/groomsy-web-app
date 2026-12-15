package com.project.groomsy.model;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;

@Entity
public class Employee extends User {

    @ManyToOne
    @JoinColumn(name = "salon_id", nullable = false)
    private Salon salon;

    protected Employee() {
        super();
    }

    public Employee(
            String firstName,
            String lastName,
            String email,
            String phoneNumber,
            String password,
            Salon salon) {

        super(
            firstName,
            lastName,
            email,
            phoneNumber,
            UserRole.EMPLOYEE,
            password
        );

        this.salon = salon;
    }

    public Salon getSalon() {
        return salon;
    }

    public void setSalon(Salon salon) {
        this.salon = salon;
    }
}