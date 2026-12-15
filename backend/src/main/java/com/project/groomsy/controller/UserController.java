package com.project.groomsy.controller;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.groomsy.dto.request.user.ChangePasswordDTO;
import com.project.groomsy.dto.request.user.UpdateUserDTO;
import com.project.groomsy.dto.response.user.UserResponseDTO;
import com.project.groomsy.model.User;
import com.project.groomsy.service.UserService;

import jakarta.validation.Valid;


@RestController 
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    @Autowired 
    public UserController(UserService userService) {
        this.userService = userService;
    }

    @DeleteMapping("/{id}") 
    public void deleteUserById(@PathVariable("id") Long id){
        userService.deleteUserById(id);
    }

    @GetMapping 
    public List<User> fetchUsers() {
        return (List<User>) userService.fetchUsers();
    }

    @PostMapping 
    public User saveUser(@RequestBody User user) {
        return userService.saveUser(user);
    }

    @PutMapping ("/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user) {
        return userService.updateUser(id, user);
    }

    @GetMapping("/{id}") 
    public Optional<User> fetchUserById(@PathVariable("id") Long id) {
        return userService.fetchUserById(id);
    }

    @PutMapping("/{id}/profile")
    public ResponseEntity<UserResponseDTO> updateProfile(@PathVariable Long id, @Valid @RequestBody UpdateUserDTO dto) {
        return ResponseEntity.ok(
            userService.updateProfile(id, dto)
        );
    }

    @PutMapping("/{id}/password")
    public ResponseEntity<Void> changePassword(
            @PathVariable Long id,
            @Valid @RequestBody ChangePasswordDTO dto) {
        userService.changePassword(id, dto);
        return ResponseEntity.noContent().build();
    }
}
