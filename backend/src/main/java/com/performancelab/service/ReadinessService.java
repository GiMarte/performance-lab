package com.performancelab.service;

import com.performancelab.dto.ReadinessRequest;
import com.performancelab.model.ReadinessEntry;
import com.performancelab.model.User;
import com.performancelab.repository.ReadinessEntryRepository;
import com.performancelab.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ReadinessService {

    private final ReadinessEntryRepository readinessRepository;
    private final UserRepository userRepository;

    public ReadinessEntry create(String username, ReadinessRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Upsert: if there's already an entry for this date, update it
        Optional<ReadinessEntry> existing = readinessRepository.findByUserIdAndDate(user.getId(), request.getDate());
        ReadinessEntry entry;
        if (existing.isPresent()) {
            entry = existing.get();
            entry.setEnergyScore(request.getEnergyScore());
            entry.setSleepScore(request.getSleepScore());
            entry.setDomsScore(request.getDomsScore());
            entry.setGlobalScore((request.getEnergyScore() + request.getSleepScore() + (11 - request.getDomsScore())) / 3.0);
        } else {
            double globalScore = (request.getEnergyScore() + request.getSleepScore() + (11 - request.getDomsScore())) / 3.0;
            entry = ReadinessEntry.builder()
                    .user(user)
                    .date(request.getDate())
                    .energyScore(request.getEnergyScore())
                    .sleepScore(request.getSleepScore())
                    .domsScore(request.getDomsScore())
                    .globalScore(globalScore)
                    .build();
        }
        return readinessRepository.save(entry);
    }

    public List<ReadinessEntry> getAll(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return readinessRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    public List<ReadinessEntry> getByDateRange(String username, LocalDate start, LocalDate end) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return readinessRepository.findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end);
    }

    public Optional<ReadinessEntry> getByDate(String username, LocalDate date) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return readinessRepository.findByUserIdAndDate(user.getId(), date);
    }
}
