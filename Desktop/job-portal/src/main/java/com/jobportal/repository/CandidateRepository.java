package com.jobportal.repository;

import com.jobportal.entity.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CandidateRepository extends JpaRepository<Candidate, Long> {

    Optional<Candidate> findByUserId(Long userId);

    @Query("SELECT c FROM Candidate c LEFT JOIN FETCH c.user WHERE c.user.id = :userId")
    Optional<Candidate> findByUserIdWithUser(Long userId);
}
