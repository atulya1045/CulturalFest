package com.fsd.event.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.fsd.event.entity.Judge;

@Repository
public interface JudgeRepository extends JpaRepository<Judge, Long> {
}
