package com.fsd.event.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fsd.event.entity.Activity;
import com.fsd.event.entity.ActivityStatus;
import com.fsd.event.exception.ResourceNotFoundException;
import com.fsd.event.repository.ActivityRepository;
import com.fsd.event.service.ActivityService;

@Service
public class ActivityServiceImpl implements ActivityService {

    @Autowired
    private ActivityRepository activityRepository;

    @Override
    public Activity createActivity(Activity activity) {
        if (activity.getEvent() == null || activity.getEvent().getEventId() == null) {
            throw new IllegalArgumentException("Event ID is required to create an activity");
        }
        return activityRepository.save(activity);
    }

    @Override
    public List<Activity> getAllActivities() {
        return activityRepository.findAll();
    }

    @Override
    public List<Activity> getActivitiesByEventId(Long eventId) {
        return activityRepository.findByEventEventId(eventId);
    }

    @Override
    public Activity getActivityById(Long id) {
        return activityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id " + id));
    }

    @Override
    public Activity updateActivity(Long id, Activity updated) {
        Activity existing = getActivityById(id);
        existing.setName(updated.getName());
        existing.setDescription(updated.getDescription());
        existing.setStartTime(updated.getStartTime());
        existing.setEndTime(updated.getEndTime());
        existing.setStatus(updated.getStatus());
        existing.setMaxParticipants(updated.getMaxParticipants());
        existing.setCurrentParticipants(updated.getCurrentParticipants());
        existing.setEvent(updated.getEvent());
        existing.setVenue(updated.getVenue());
        existing.setJudge(updated.getJudge());
        return activityRepository.save(existing);
    }

    @Override
    public void deleteActivity(Long id) {
        activityRepository.deleteById(id);
    }

    @Override
    public Activity incrementParticipantCount(Long activityId) {
        Activity activity = getActivityById(activityId);
        if (activity.getCurrentParticipants() < activity.getMaxParticipants()) {
            activity.setCurrentParticipants(activity.getCurrentParticipants() + 1);
            return activityRepository.save(activity);
        }
        throw new IllegalStateException("Activity is full. Cannot add more participants.");
    }

    @Override
    public Activity decrementParticipantCount(Long activityId) {
        Activity activity = getActivityById(activityId);
        if (activity.getCurrentParticipants() > 0) {
            activity.setCurrentParticipants(activity.getCurrentParticipants() - 1);
            return activityRepository.save(activity);
        }
        throw new IllegalStateException("No participants to remove.");
    }

    @Override
    public List<Activity> getActivitiesByStatus(ActivityStatus status) {
        return activityRepository.findByStatus(status);
    }
}
