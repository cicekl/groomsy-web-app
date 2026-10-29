package com.project.groomsy.controller;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.project.groomsy.service.UserService;


@RestController 
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @DeleteMapping("/users/{id}") 
    public void deleteUserById(@PathVariable("id") Long id){
        userService.deleteUserById(id);
    }
}
