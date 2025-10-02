package com.fsd.event.controller;

import com.fsd.event.entity.Activity;
import com.fsd.event.entity.ActivityStatus;
import com.fsd.event.service.ActivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin(origins = "http://localhost:4200")
public class ActivityController {

    @Autowired
    private ActivityService activityService;

    // Admin: Create Activity
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Activity> createActivity(@RequestBody Activity activity) {
        return ResponseEntity.ok(activityService.createActivity(activity));
    }

    // Get all Activities
    @GetMapping
    public ResponseEntity<List<Activity>> getAllActivities() {
        return ResponseEntity.ok(activityService.getAllActivities());
    }

    // Get Activities by Event ID
    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<Activity>> getByEventId(@PathVariable Long eventId) {
        return ResponseEntity.ok(activityService.getActivitiesByEventId(eventId));
    }

    // Get Activities by Status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Activity>> getByStatus(@PathVariable ActivityStatus status) {
        return ResponseEntity.ok(activityService.getActivitiesByStatus(status));
    }

    // Get Activity by ID
    @GetMapping("/{id}")
    public ResponseEntity<Activity> getActivityById(@PathVariable Long id) {
        return ResponseEntity.ok(activityService.getActivityById(id));
    }

    // Admin: Update Activity
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Activity> updateActivity(@PathVariable Long id, @RequestBody Activity activity) {
        return ResponseEntity.ok(activityService.updateActivity(id, activity));
    }

    // Admin: Delete Activity
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteActivity(@PathVariable Long id) {
        activityService.deleteActivity(id);
        return ResponseEntity.noContent().build();
    }

    // Participant Management
    @PostMapping("/{id}/join")
    public ResponseEntity<Activity> joinActivity(@PathVariable Long id) {
        return ResponseEntity.ok(activityService.incrementParticipantCount(id));
    }

    @PostMapping("/{id}/leave")
    public ResponseEntity<Activity> leaveActivity(@PathVariable Long id) {
        return ResponseEntity.ok(activityService.decrementParticipantCount(id));
    }
}
