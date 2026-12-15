package com.project.groomsy.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.dto.request.user.LoginUserDTO;
import com.project.groomsy.dto.request.user.RegisterUserDTO;
import com.project.groomsy.dto.response.user.UserResponseDTO;
import com.project.groomsy.mapper.UserMapper;
import com.project.groomsy.model.Client;
import com.project.groomsy.model.ServiceProvider;
import com.project.groomsy.model.User;
import com.project.groomsy.model.UserRole;
import com.project.groomsy.repository.ClientRepository;
import com.project.groomsy.repository.ServiceProviderRepository;
import com.project.groomsy.repository.UserRepository;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final ClientRepository clientRepository;
    private final ServiceProviderRepository serviceProviderRepository;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;


    public AuthService(UserRepository userRepository, ClientRepository clientRepository, PasswordEncoder passwordEncoder, UserMapper userMapper, ServiceProviderRepository serviceProviderRepository) {
        this.userRepository = userRepository;
        this.clientRepository = clientRepository;
        this.passwordEncoder = passwordEncoder;
        this.userMapper = userMapper;
        this.serviceProviderRepository = serviceProviderRepository;
    }

    public UserResponseDTO register(RegisterUserDTO dto) {
        if(userRepository.existsByEmail(dto.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "User with this email adress already exists.");
        }
        String encodedPassword = passwordEncoder.encode(dto.getPassword());

         if (dto.getUserRole() == UserRole.CLIENT) {

            Client client = userMapper.toClient(
                dto,
                encodedPassword
            );

            return userMapper.toDTO(
                clientRepository.save(client)
            );
        }

        ServiceProvider serviceProvider =
            userMapper.toServiceProvider(dto, encodedPassword);

        return userMapper.toDTO(
            serviceProviderRepository.save(serviceProvider)
        );
    }

    public UserResponseDTO login(LoginUserDTO dto) {
        User user = userRepository.findByEmail(dto.getEmail()).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password."));

        return userMapper.toDTO(user);
    }
}
