package com.fsd.event.dto;

import lombok.Data;

@Data
public class ActivityDTO {
    private Long id;
    private String name;
    private String description;
    private Long eventId;
    private Long venueId;
    private Long judgeId;
}
