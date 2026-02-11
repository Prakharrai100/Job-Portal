package com.jobportal.service.impl;

import com.jobportal.dto.response.CandidateSummaryResponse;
import com.jobportal.dto.response.RecruiterSummaryResponse;
import com.jobportal.dto.response.UserResponse;
import com.jobportal.entity.User;
import com.jobportal.exception.ResourceNotFoundException;
import com.jobportal.repository.UserRepository;
import com.jobportal.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<UserResponse> getAllUsers(Pageable pageable) {
        Page<User> users = userRepository.findAll(pageable);
        return users.map(this::mapToUserResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponse getUserById(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return mapToUserResponse(user);
    }

    @Override
    @Transactional
    public UserResponse toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        user.setEnabled(!user.getEnabled());
        user = userRepository.save(user);

        return mapToUserResponse(user);
    }

    @Override
    @Transactional
    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        userRepository.delete(user);
    }

    private UserResponse mapToUserResponse(User user) {
        RecruiterSummaryResponse recruiterProfile = null;
        CandidateSummaryResponse candidateProfile = null;

        if (user.getRecruiter() != null) {
            recruiterProfile = RecruiterSummaryResponse.builder()
                    .id(user.getRecruiter().getId())
                    .companyName(user.getRecruiter().getCompanyName())
                    .companyDescription(user.getRecruiter().getCompanyDescription())
                    .website(user.getRecruiter().getWebsite())
                    .build();
        }

        if (user.getCandidate() != null) {
            candidateProfile = CandidateSummaryResponse.builder()
                    .id(user.getCandidate().getId())
                    .fullName(user.getCandidate().getFullName())
                    .email(user.getEmail())
                    .phone(user.getCandidate().getPhone())
                    .skills(user.getCandidate().getSkills())
                    .resumeUrl(user.getCandidate().getResumeUrl())
                    .build();
        }

        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .enabled(user.getEnabled())
                .roles(user.getRoles().stream()
                        .map(role -> role.getName().name())
                        .collect(Collectors.toSet()))
                .createdAt(user.getCreatedAt())
                .recruiterProfile(recruiterProfile)
                .candidateProfile(candidateProfile)
                .build();
    }
}
