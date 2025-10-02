package com.fsd.event.service.impl;

import com.fsd.event.entity.Judge;
import com.fsd.event.exception.ResourceNotFoundException;
import com.fsd.event.repository.JudgeRepository;
import com.fsd.event.service.JudgeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JudgeServiceImpl implements JudgeService {

    @Autowired
    private JudgeRepository judgeRepository;

    @Override
    public Judge createJudge(Judge judge) {
        return judgeRepository.save(judge);
    }

    @Override
    public List<Judge> getAllJudges() {
        return judgeRepository.findAll();
    }

    @Override
    public Judge getJudgeById(Long id) {
        return judgeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Judge not found with id " + id));
    }

    @Override
    public Judge updateJudge(Long id, Judge judge) {
        Judge existing = getJudgeById(id);
        existing.setName(judge.getName());
        existing.setEmail(judge.getEmail());
        existing.setPhone(judge.getPhone());
        existing.setExpertise(judge.getExpertise());
        return judgeRepository.save(existing);
    }

    @Override
    public void deleteJudge(Long id) {
        judgeRepository.deleteById(id);
    }
} 