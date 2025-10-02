package com.fsd.event.service;

import com.fsd.event.entity.Activity;
import com.fsd.event.entity.ActivityStatus;

import java.util.List;

public interface ActivityService {
    Activity createActivity(Activity activity);
    List<Activity> getAllActivities();
    List<Activity> getActivitiesByEventId(Long eventId);
    Activity getActivityById(Long id);
    Activity updateActivity(Long id, Activity activity);
    void deleteActivity(Long id);
    
    // Additional methods for participant management
    Activity incrementParticipantCount(Long activityId);
    Activity decrementParticipantCount(Long activityId);
    List<Activity> getActivitiesByStatus(ActivityStatus status);
}
