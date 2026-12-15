package com.project.groomsy.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.dto.request.user.ChangePasswordDTO;
import com.project.groomsy.dto.request.user.UpdateUserDTO;
import com.project.groomsy.dto.response.user.UserResponseDTO;
import com.project.groomsy.model.User;
import com.project.groomsy.repository.ClientRepository;
import com.project.groomsy.repository.UserRepository;
import com.project.groomsy.mapper.UserMapper;

@Service 
public class UserService {

     private final UserRepository userRepository;
     private final UserMapper userMapper;
     private final PasswordEncoder passwordEncoder;

    @Autowired 
    public UserService(UserRepository userRepository, ClientRepository clientRepository, UserMapper userMapper, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }


    public User saveUser(User user) {
        return userRepository.save(user);
    }

    public List<User> fetchUsers() {
        return (List<User>) userRepository.findAll();
    }

    public User updateUser(Long id, User updatedUser) { 
        User existingUser = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found."));
        existingUser.setFirstName(updatedUser.getFirstName());
        existingUser.setLastName(updatedUser.getLastName());
        existingUser.setEmail(updatedUser.getEmail());
        existingUser.setPhoneNumber(updatedUser.getPhoneNumber());
        existingUser.setUserRole(updatedUser.getUserRole());
        return userRepository.save(existingUser);
    }

    public Optional<User> fetchUserById(Long id) {
        return userRepository.findById(id);
    }

    public void deleteUserById(Long id) {
        userRepository.deleteById(id);
    }

    public UserResponseDTO updateProfile(Long id, UpdateUserDTO dto) {

    User user = userRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "User not found."
        ));

    if (!user.getEmail().equals(dto.getEmail())
            && userRepository.existsByEmail(dto.getEmail())) {
        throw new ResponseStatusException(
            HttpStatus.CONFLICT,
            "Email address is already in use."
        );
    }
        userMapper.updateUserFromDTO(user, dto);
        User updatedUser = userRepository.save(user);
        return userMapper.toDTO(updatedUser);
    }

    public void changePassword(Long id, ChangePasswordDTO dto) {

    User user = userRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "User not found."
        ));

            if (!passwordEncoder.matches(
                    dto.getOldPassword(), user.getPassword())) {

                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Incorrect old password."
                );
            }

            if (dto.getNewPassword().getBytes(
                    java.nio.charset.StandardCharsets.UTF_8).length > 72) {
                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Password is too long."
                );
            }
            user.setPassword(
                passwordEncoder.encode(dto.getNewPassword())
            );
            userRepository.save(user);
        }
}
