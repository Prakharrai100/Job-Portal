package com.jobportal.config;

import com.jobportal.entity.Role;
import com.jobportal.entity.Role.RoleName;
import com.jobportal.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) {
        // Initialize roles if they don't exist
        if (roleRepository.count() == 0) {
            Arrays.stream(RoleName.values()).forEach(roleName -> {
                Role role = Role.builder()
                        .name(roleName)
                        .build();
                roleRepository.save(role);
            });
            System.out.println("Roles initialized successfully!");
        }
    }
}
