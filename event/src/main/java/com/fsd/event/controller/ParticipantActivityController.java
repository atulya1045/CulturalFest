package com.fsd.event.controller;

import com.fsd.event.entity.ParticipantActivity;
import com.fsd.event.security.SecurityUtils;
import com.fsd.event.service.ParticipantActivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/participant-activities")
public class ParticipantActivityController {

    @Autowired
    private ParticipantActivityService participantActivityService;

    @PostMapping("/register/{activityId}")
    @PreAuthorize("hasRole('PARTICIPANT')")
    public ResponseEntity<ParticipantActivity> registerForActivity(@PathVariable Long activityId) {
        Long participantId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(participantActivityService.registerParticipant(participantId, activityId));
    }

    @DeleteMapping("/unregister/{activityId}")
    @PreAuthorize("hasRole('PARTICIPANT')")
    public ResponseEntity<Void> unregisterFromActivity(@PathVariable Long activityId) {
        Long participantId = SecurityUtils.getCurrentUserId();
        participantActivityService.unregisterParticipant(participantId, activityId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/my-activities")
    @PreAuthorize("hasRole('PARTICIPANT')")
    public ResponseEntity<List<ParticipantActivity>> getMyActivities() {
        Long participantId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(participantActivityService.getParticipantActivities(participantId));
    }

    @GetMapping("/activity/{activityId}/participants")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ParticipantActivity>> getActivityParticipants(@PathVariable Long activityId) {
        return ResponseEntity.ok(participantActivityService.getActivityParticipants(activityId));
    }
} 