package com.jobportal.repository;

import com.jobportal.entity.Job;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface JobRepository extends JpaRepository<Job, Long> {

    // Fetch job with recruiter to avoid N+1
    @Query("SELECT j FROM Job j LEFT JOIN FETCH j.recruiter r LEFT JOIN FETCH r.user WHERE j.id = :id")
    Optional<Job> findByIdWithRecruiter(@Param("id") Long id);

    // Find all jobs with recruiter info (for listing)
    @Query("SELECT j FROM Job j LEFT JOIN FETCH j.recruiter r LEFT JOIN FETCH r.user")
    Page<Job> findAllWithRecruiter(Pageable pageable);

    // Find active jobs only
    @Query("SELECT j FROM Job j LEFT JOIN FETCH j.recruiter r LEFT JOIN FETCH r.user WHERE j.isActive = true")
    Page<Job> findActiveJobsWithRecruiter(Pageable pageable);

    // Find jobs by recruiter
    @Query("SELECT j FROM Job j WHERE j.recruiter.id = :recruiterId")
    Page<Job> findByRecruiterId(@Param("recruiterId") Long recruiterId, Pageable pageable);

    // Search jobs by title or location
    @Query("SELECT j FROM Job j LEFT JOIN FETCH j.recruiter r LEFT JOIN FETCH r.user " +
           "WHERE (LOWER(j.title) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
           "OR LOWER(j.location) LIKE LOWER(CONCAT('%', :keyword, '%'))) " +
           "AND j.isActive = true")
    Page<Job> searchActiveJobs(@Param("keyword") String keyword, Pageable pageable);
}
