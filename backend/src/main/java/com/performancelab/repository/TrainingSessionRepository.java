package com.performancelab.repository;

import com.performancelab.model.TrainingSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface TrainingSessionRepository extends JpaRepository<TrainingSession, Long> {

    List<TrainingSession> findByUserIdOrderByDateDesc(Long userId);

    List<TrainingSession> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate start, LocalDate end);

    List<TrainingSession> findByUserIdAndDate(Long userId, LocalDate date);
}
