package com.performancelab.repository;

import com.performancelab.model.Workout;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface WorkoutRepository extends JpaRepository<Workout, Long> {

    List<Workout> findByUserIdOrderByDateDesc(Long userId);

    List<Workout> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate start, LocalDate end);

    @Query("SELECT AVG(w.durationMinutes) FROM Workout w WHERE w.user.id = :userId AND w.date >= :since")
    Double findAvgDurationSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT COUNT(w) FROM Workout w WHERE w.user.id = :userId AND w.date >= :since")
    Integer countSince(@Param("userId") Long userId, @Param("since") LocalDate since);
}
