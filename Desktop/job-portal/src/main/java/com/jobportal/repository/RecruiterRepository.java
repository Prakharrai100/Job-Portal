package com.jobportal.repository;

import com.jobportal.entity.Recruiter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RecruiterRepository extends JpaRepository<Recruiter, Long> {

    Optional<Recruiter> findByUserId(Long userId);

    @Query("SELECT r FROM Recruiter r LEFT JOIN FETCH r.user WHERE r.user.id = :userId")
    Optional<Recruiter> findByUserIdWithUser(Long userId);
}
