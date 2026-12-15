package com.project.groomsy.dto.request.user;

import com.project.groomsy.model.UserRole;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class RegisterUserDTO {

    @NotBlank(message = "First name is required.")
    private String firstName;
    @NotBlank(message = "Last name is required.")
    private String lastName;
    @NotBlank(message = "Email is required.")
    private String email;
    @NotBlank(message = "Phone number is required.")
    private String phoneNumber;
    @NotBlank(message = "Password is required.")
    @Size(min = 8, message = "Password must containt at least 8 characters.")
    private String password;
    @NotNull(message = "User role is required.")
    private UserRole userRole;

    public RegisterUserDTO() {

    }

     public RegisterUserDTO(String firstName, String lastName, String email,
      String phoneNumber, String password, UserRole userRole) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.password = password;
        this.userRole = userRole;
    }

     public String getFirstName() {
         return firstName;
     }

     public void setFirstName(String firstName) {
         this.firstName = firstName;
     }

     public String getLastName() {
         return lastName;
     }

     public void setLastName(String lastName) {
         this.lastName = lastName;
     }

     public String getEmail() {
         return email;
     }

     public void setEmail(String email) {
         this.email = email;
     }

     public String getPhoneNumber() {
         return phoneNumber;
     }

     public void setPhoneNumber(String phoneNumber) {
         this.phoneNumber = phoneNumber;
     }

     public String getPassword() {
         return password;
     }

     public void setPassword(String password) {
         this.password = password;
     }

     public UserRole getUserRole() {
         return userRole;
     }

     public void setUserRole(UserRole userRole) {
         this.userRole = userRole;
     }

    

    
}
