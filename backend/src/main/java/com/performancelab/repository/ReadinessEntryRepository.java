package com.performancelab.repository;

import com.performancelab.model.ReadinessEntry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ReadinessEntryRepository extends JpaRepository<ReadinessEntry, Long> {

    List<ReadinessEntry> findByUserIdOrderByDateDesc(Long userId);

    List<ReadinessEntry> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate start, LocalDate end);

    Optional<ReadinessEntry> findByUserIdAndDate(Long userId, LocalDate date);
}
