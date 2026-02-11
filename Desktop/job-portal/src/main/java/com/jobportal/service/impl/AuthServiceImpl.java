package com.jobportal.service.impl;

import com.jobportal.dto.request.LoginRequest;
import com.jobportal.dto.request.RegisterRequest;
import com.jobportal.dto.response.AuthResponse;
import com.jobportal.entity.Candidate;
import com.jobportal.entity.Recruiter;
import com.jobportal.entity.Role;
import com.jobportal.entity.User;
import com.jobportal.exception.BadRequestException;
import com.jobportal.repository.CandidateRepository;
import com.jobportal.repository.RecruiterRepository;
import com.jobportal.repository.RoleRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.security.JwtTokenProvider;
import com.jobportal.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final RecruiterRepository recruiterRepository;
    private final CandidateRepository candidateRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Check if user already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered");
        }

        // Create user
        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .enabled(true)
                .build();

        // Assign role
        Role role = roleRepository.findByName(request.getRole())
                .orElseThrow(() -> new BadRequestException("Role not found"));
        
        user.addRole(role);
        user = userRepository.save(user);

        // Create role-specific profile
        switch (request.getRole()) {
            case ROLE_RECRUITER:
                if (request.getCompanyName() == null || request.getCompanyName().isBlank()) {
                    throw new BadRequestException("Company name is required for recruiter registration");
                }
                Recruiter recruiter = Recruiter.builder()
                        .companyName(request.getCompanyName())
                        .companyDescription(request.getCompanyDescription())
                        .website(request.getWebsite())
                        .user(user)
                        .build();
                recruiterRepository.save(recruiter);
                break;

            case ROLE_CANDIDATE:
                Candidate candidate = Candidate.builder()
                        .fullName(request.getFullName())
                        .phone(request.getPhone())
                        .skills(request.getSkills())
                        .bio(request.getBio())
                        .user(user)
                        .build();
                candidateRepository.save(candidate);
                break;

            case ROLE_ADMIN:
                // Admin doesn't need additional profile
                break;
        }

        // Generate JWT token
        String jwt = jwtTokenProvider.generateTokenFromEmail(user.getEmail());

        Set<String> roles = user.getRoles().stream()
                .map(r -> r.getName().name())
                .collect(Collectors.toSet());

        return new AuthResponse(jwt, user.getId(), user.getEmail(), roles);
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);

        String jwt = jwtTokenProvider.generateToken(authentication);

        User user = userRepository.findByEmailWithRoles(request.getEmail())
                .orElseThrow(() -> new BadRequestException("User not found"));

        Set<String> roles = user.getRoles().stream()
                .map(role -> role.getName().name())
                .collect(Collectors.toSet());

        return new AuthResponse(jwt, user.getId(), user.getEmail(), roles);
    }
}
