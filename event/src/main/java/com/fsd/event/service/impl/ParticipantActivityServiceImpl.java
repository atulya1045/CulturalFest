package com.fsd.event.service.impl;

import com.fsd.event.entity.Activity;
import com.fsd.event.entity.ParticipantActivity;
import com.fsd.event.entity.User;
import com.fsd.event.exception.ResourceNotFoundException;
import com.fsd.event.repository.ActivityRepository;
import com.fsd.event.repository.ParticipantActivityRepository;
import com.fsd.event.repository.UserRepository;
import com.fsd.event.service.ParticipantActivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ParticipantActivityServiceImpl implements ParticipantActivityService {

    @Autowired
    private ParticipantActivityRepository participantActivityRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ActivityRepository activityRepository;

    @Override
    @Transactional
    public ParticipantActivity registerParticipant(Long participantId, Long activityId) {
        if (isParticipantRegistered(participantId, activityId)) {
            throw new IllegalStateException("Participant is already registered for this activity");
        }

        User participant = userRepository.findById(participantId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + participantId));
        
        Activity activity = activityRepository.findById(activityId)
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id: " + activityId));

        ParticipantActivity participantActivity = new ParticipantActivity();
        participantActivity.setParticipant(participant);
        participantActivity.setActivity(activity);

        return participantActivityRepository.save(participantActivity);
    }

    @Override
    @Transactional
    public void unregisterParticipant(Long participantId, Long activityId) {
        ParticipantActivity participantActivity = participantActivityRepository
                .findByParticipantIdAndActivityActivityId(participantId, activityId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Registration not found for participant: " + participantId + " and activity: " + activityId));
        
        participantActivityRepository.delete(participantActivity);
    }

    @Override
    public List<ParticipantActivity> getParticipantActivities(Long participantId) {
        return participantActivityRepository.findByParticipantId(participantId);
    }

    @Override
    public List<ParticipantActivity> getActivityParticipants(Long activityId) {
        return participantActivityRepository.findByActivityActivityId(activityId);
    }

    @Override
    public boolean isParticipantRegistered(Long participantId, Long activityId) {
        return participantActivityRepository.existsByParticipantIdAndActivityActivityId(participantId, activityId);
    }
} 