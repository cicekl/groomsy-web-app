package com.project.groomsy.service;

import java.util.List;
import java.nio.charset.StandardCharsets;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.project.groomsy.dto.request.employee.EmployeeDTO;
import com.project.groomsy.dto.request.employee.EmployeeRequestDTO;
import com.project.groomsy.mapper.EmployeeMapper;
import com.project.groomsy.model.Employee;
import com.project.groomsy.model.Salon;
import com.project.groomsy.repository.EmployeeRepository;
import com.project.groomsy.repository.SalonRepository;
import com.project.groomsy.repository.UserRepository;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final SalonRepository salonRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmployeeMapper employeeMapper;

    public EmployeeService(
            EmployeeRepository employeeRepository,
            SalonRepository salonRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            EmployeeMapper employeeMapper) {

        this.employeeRepository = employeeRepository;
        this.salonRepository = salonRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.employeeMapper = employeeMapper;
    }

    @Transactional(readOnly = true)
    public List<EmployeeDTO> fetchEmployeesByEmployeeId(
            Long employeeId) {

        Employee employee = employeeRepository.findById(employeeId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Zaposlenik nije pronađen."
            ));

        Long salonId = employee.getSalon().getId();

        return employeeRepository.findBySalonId(salonId)
            .stream()
            .map(employeeMapper::toDTO)
            .toList();
    }

    private Salon findOwnedSalon(Long ownerId, Long salonId) {

        Salon salon = salonRepository.findById(salonId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Salon nije pronađen."
            ));

        if (salon.getOwner() == null ||
            !salon.getOwner().getId().equals(ownerId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Salon ne pripada ovom vlasniku."
            );
        }

        return salon;
    }

    @Transactional(readOnly = true)
    public List<EmployeeDTO> fetchEmployees(
            Long ownerId,
            Long salonId) {

        findOwnedSalon(ownerId, salonId);

        return employeeRepository.findBySalonId(salonId)
            .stream()
            .map(employeeMapper::toDTO)
            .toList();
    }

    @Transactional
    public EmployeeDTO saveEmployee(
            Long ownerId,
            Long salonId,
            EmployeeRequestDTO dto) {

        Salon salon = findOwnedSalon(ownerId, salonId);

        if (userRepository.existsByEmail(dto.email())) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Korisnik s ovom e-mail adresom već postoji."
            );
        }

        if (dto.password().getBytes(StandardCharsets.UTF_8).length > 72) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Lozinka je predugačka."
            );
        }

        String encodedPassword =
            passwordEncoder.encode(dto.password());

        Employee employee = employeeMapper.toEntity(
            dto,
            encodedPassword,
            salon
        );

        Employee savedEmployee =
            employeeRepository.save(employee);

        return employeeMapper.toDTO(savedEmployee);
    }

    @Transactional
    public void deleteEmployee(
            Long ownerId,
            Long salonId,
            Long employeeId) {

        findOwnedSalon(ownerId, salonId);

        Employee employee = employeeRepository
            .findById(employeeId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Zaposlenik nije pronađen."
            ));

        if (!employee.getSalon().getId().equals(salonId)) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Zaposlenik ne pripada ovom salonu."
            );
        }

        employeeRepository.delete(employee);
    }
}