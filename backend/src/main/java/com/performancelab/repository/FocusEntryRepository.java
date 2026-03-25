package com.performancelab.repository;

import com.performancelab.model.FocusEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface FocusEntryRepository extends JpaRepository<FocusEntry, Long> {

    List<FocusEntry> findByUserIdOrderByDateDesc(Long userId);

    List<FocusEntry> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate start, LocalDate end);

    @Query("SELECT AVG(f.score) FROM FocusEntry f WHERE f.user.id = :userId AND f.date >= :since")
    Double findAvgScoreSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT COUNT(f) FROM FocusEntry f WHERE f.user.id = :userId AND f.date >= :since")
    Integer countSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT MAX(f.score) FROM FocusEntry f WHERE f.user.id = :userId AND f.date >= :since")
    Integer findBestFocusScore(@Param("userId") Long userId, @Param("since") LocalDate since);
}
