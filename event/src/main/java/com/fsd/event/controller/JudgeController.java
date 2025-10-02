package com.fsd.event.controller;

import com.fsd.event.entity.Judge;
import com.fsd.event.service.JudgeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/judges")
public class JudgeController {

    @Autowired
    private JudgeService judgeService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Judge> createJudge(@RequestBody Judge judge) {
        return ResponseEntity.ok(judgeService.createJudge(judge));
    }

    @GetMapping
    public ResponseEntity<List<Judge>> getAllJudges() {
        return ResponseEntity.ok(judgeService.getAllJudges());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Judge> getJudgeById(@PathVariable Long id) {
        return ResponseEntity.ok(judgeService.getJudgeById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Judge> updateJudge(@PathVariable Long id, @RequestBody Judge judge) {
        return ResponseEntity.ok(judgeService.updateJudge(id, judge));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteJudge(@PathVariable Long id) {
        judgeService.deleteJudge(id);
        return ResponseEntity.noContent().build();
    }
} 