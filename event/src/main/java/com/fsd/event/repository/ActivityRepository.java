package com.fsd.event.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.fsd.event.entity.Activity;
import com.fsd.event.entity.ActivityStatus;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, Long> {
    List<Activity> findByEventEventId(Long eventId); // Get activities by event ID
    List<Activity> findByStatus(ActivityStatus status); // Get activities by status
    List<Activity> findByStatusIn(List<ActivityStatus> statuses); // Get activities by multiple statuses
}
