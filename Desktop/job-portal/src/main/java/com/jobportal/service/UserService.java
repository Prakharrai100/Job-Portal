package com.jobportal.service;

import com.jobportal.dto.response.UserResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface UserService {
    
    Page<UserResponse> getAllUsers(Pageable pageable);
    
    UserResponse getUserById(Long userId);
    
    UserResponse toggleUserStatus(Long userId);
    
    void deleteUser(Long userId);
}
