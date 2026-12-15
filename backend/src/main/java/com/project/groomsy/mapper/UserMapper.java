package com.project.groomsy.mapper;

import org.springframework.stereotype.Component;

import com.project.groomsy.dto.request.user.RegisterUserDTO;
import com.project.groomsy.dto.request.user.UpdateUserDTO;
import com.project.groomsy.dto.response.user.UserResponseDTO;
import com.project.groomsy.model.Client;
import com.project.groomsy.model.ServiceProvider;
import com.project.groomsy.model.User;

@Component
public class UserMapper {
    public Client toClient(RegisterUserDTO dto, String encodedPassword) {
        return new Client(dto.getFirstName(), dto.getLastName(), dto.getEmail(), dto.getPhoneNumber(), encodedPassword);
    }

    public ServiceProvider toServiceProvider(RegisterUserDTO dto, String encodedPassword
) { return new ServiceProvider(dto.getFirstName(), dto.getLastName(), dto.getEmail(), dto.getPhoneNumber(), encodedPassword );
}

    public UserResponseDTO toDTO(User user) {
        return new UserResponseDTO(
            user.getId(),
            user.getFirstName(),
            user.getLastName(),
            user.getEmail(),
            user.getPhoneNumber(),
            user.getUserRole()
        );
    }

    public void updateUserFromDTO(User user, UpdateUserDTO dto) {
    user.setFirstName(dto.getFirstName());
    user.setLastName(dto.getLastName());
    user.setEmail(dto.getEmail());
    user.setPhoneNumber(dto.getPhoneNumber());
    }
}
