package com.fsd.event.service.impl;

import com.fsd.event.entity.Venue;
import com.fsd.event.exception.ResourceNotFoundException;
import com.fsd.event.repository.VenueRepository;
import com.fsd.event.service.VenueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VenueServiceImpl implements VenueService {

    @Autowired
    private VenueRepository venueRepository;

    @Override
    public Venue createVenue(Venue venue) {
        return venueRepository.save(venue);
    }

    @Override
    public List<Venue> getAllVenues() {
        return venueRepository.findAll();
    }

    @Override
    public Venue getVenueById(Long id) {
        return venueRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Venue not found with id " + id));
    }

    @Override
    public Venue updateVenue(Long id, Venue venue) {
        Venue existing = getVenueById(id);
        existing.setName(venue.getName());
        existing.setLocation(venue.getLocation());
        existing.setCapacity(venue.getCapacity());
        return venueRepository.save(existing);
    }

    @Override
    public void deleteVenue(Long id) {
        venueRepository.deleteById(id);
    }
} 