package com.fsd.event.service;

import com.fsd.event.entity.ParticipantActivity;
import java.util.List;

public interface ParticipantActivityService {
    ParticipantActivity registerParticipant(Long participantId, Long activityId);
    void unregisterParticipant(Long participantId, Long activityId);
    List<ParticipantActivity> getParticipantActivities(Long participantId);
    List<ParticipantActivity> getActivityParticipants(Long activityId);
    boolean isParticipantRegistered(Long participantId, Long activityId);
} 