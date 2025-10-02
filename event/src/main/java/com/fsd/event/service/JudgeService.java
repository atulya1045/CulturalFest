package com.fsd.event.service;

import com.fsd.event.entity.Judge;
import java.util.List;

public interface JudgeService {
    Judge createJudge(Judge judge);
    List<Judge> getAllJudges();
    Judge getJudgeById(Long id);
    Judge updateJudge(Long id, Judge judge);
    void deleteJudge(Long id);
} 