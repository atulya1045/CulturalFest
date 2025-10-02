package com.fsd.event.repository;

import com.fsd.event.entity.ParticipantActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ParticipantActivityRepository extends JpaRepository<ParticipantActivity, Long> {
    Optional<ParticipantActivity> findByParticipantIdAndActivityActivityId(Long participantId, Long activityId);
    List<ParticipantActivity> findByParticipantId(Long participantId);
    List<ParticipantActivity> findByActivityActivityId(Long activityId);
    boolean existsByParticipantIdAndActivityActivityId(Long participantId, Long activityId);
} 