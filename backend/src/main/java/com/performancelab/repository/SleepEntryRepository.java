package com.performancelab.repository;

import com.performancelab.model.SleepEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface SleepEntryRepository extends JpaRepository<SleepEntry, Long> {

    List<SleepEntry> findByUserIdOrderByDateDesc(Long userId);

    List<SleepEntry> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate start, LocalDate end);

    @Query("SELECT AVG(s.hoursSlept) FROM SleepEntry s WHERE s.user.id = :userId AND s.date >= :since")
    Double findAvgHoursSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT AVG(s.quality) FROM SleepEntry s WHERE s.user.id = :userId AND s.date >= :since")
    Double findAvgQualitySince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT COUNT(s) FROM SleepEntry s WHERE s.user.id = :userId AND s.date >= :since")
    Integer countSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT MAX(s.hoursSlept) FROM SleepEntry s WHERE s.user.id = :userId AND s.date >= :since")
    Double findBestSleepHours(@Param("userId") Long userId, @Param("since") LocalDate since);
}
