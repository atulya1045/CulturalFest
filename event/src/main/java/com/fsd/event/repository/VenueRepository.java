package com.fsd.event.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.fsd.event.entity.Venue;

@Repository
public interface VenueRepository extends JpaRepository<Venue, Long> {
}
