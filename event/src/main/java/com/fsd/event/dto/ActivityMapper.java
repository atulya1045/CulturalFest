package com.fsd.event.dto;

import com.fsd.event.entity.Activity;

public class ActivityMapper {

    public static ActivityDTO toDTO(Activity activity) {
        ActivityDTO dto = new ActivityDTO();
        dto.setId(activity.getActivityId());
        dto.setName(activity.getName());
        dto.setDescription(activity.getDescription());
        dto.setEventId(activity.getEvent().getEventId());
        if (activity.getVenue() != null) dto.setVenueId(activity.getVenue().getVenueId());
        if (activity.getJudge() != null) dto.setJudgeId(activity.getJudge().getJudgeId());
        return dto;
    }

    public static Activity toEntity(ActivityDTO dto) {
        Activity activity = new Activity();
        activity.setActivityId(dto.getId());
        activity.setName(dto.getName());
        activity.setDescription(dto.getDescription());
        // Set event, venue, and judge externally in service using repository lookups
        return activity;
    }
}
