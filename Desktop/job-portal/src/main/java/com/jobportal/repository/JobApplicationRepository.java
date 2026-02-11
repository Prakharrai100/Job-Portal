package com.jobportal.repository;

import com.jobportal.entity.JobApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    // Check if candidate already applied to a job
    Boolean existsByJobIdAndCandidateId(Long jobId, Long candidateId);

    // Find application by ID with job and candidate
    @Query("SELECT a FROM JobApplication a " +
           "LEFT JOIN FETCH a.job j " +
           "LEFT JOIN FETCH j.recruiter r " +
           "LEFT JOIN FETCH a.candidate c " +
           "WHERE a.id = :id")
    Optional<JobApplication> findByIdWithDetails(@Param("id") Long id);

    // Find all applications for a candidate
    @Query("SELECT a FROM JobApplication a " +
           "LEFT JOIN FETCH a.job j " +
           "LEFT JOIN FETCH j.recruiter r " +
           "WHERE a.candidate.id = :candidateId")
    Page<JobApplication> findByCandidateId(@Param("candidateId") Long candidateId, Pageable pageable);

    // Find all applications for a specific job
    @Query("SELECT a FROM JobApplication a " +
           "LEFT JOIN FETCH a.candidate c " +
           "LEFT JOIN FETCH c.user " +
           "WHERE a.job.id = :jobId")
    Page<JobApplication> findByJobId(@Param("jobId") Long jobId, Pageable pageable);

    // Find all applications for jobs posted by a recruiter
    @Query("SELECT a FROM JobApplication a " +
           "LEFT JOIN FETCH a.job j " +
           "LEFT JOIN FETCH a.candidate c " +
           "LEFT JOIN FETCH c.user " +
           "WHERE j.recruiter.id = :recruiterId")
    Page<JobApplication> findByRecruiterId(@Param("recruiterId") Long recruiterId, Pageable pageable);

    // Count applications for a job
    Long countByJobId(Long jobId);
}
