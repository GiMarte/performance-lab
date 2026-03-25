package com.performancelab.repository;

import com.performancelab.model.TrainingSet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface TrainingSetRepository extends JpaRepository<TrainingSet, Long> {

    List<TrainingSet> findBySessionIdOrderByTimestampDesc(Long sessionId);

    @Query("SELECT ts FROM TrainingSet ts WHERE ts.session.user.id = :userId ORDER BY ts.timestamp DESC")
    List<TrainingSet> findAllByUserId(@Param("userId") Long userId);

    @Query("SELECT ts FROM TrainingSet ts WHERE ts.session.user.id = :userId AND ts.date BETWEEN :start AND :end ORDER BY ts.timestamp DESC")
    List<TrainingSet> findByUserIdAndDateRange(@Param("userId") Long userId,
                                               @Param("start") LocalDate start,
                                               @Param("end") LocalDate end);

    @Query("SELECT ts FROM TrainingSet ts WHERE ts.session.user.id = :userId AND ts.exerciseName = :exerciseName ORDER BY ts.date DESC")
    List<TrainingSet> findByUserIdAndExerciseName(@Param("userId") Long userId,
                                                  @Param("exerciseName") String exerciseName);

    @Query("SELECT COUNT(ts) FROM TrainingSet ts WHERE ts.session.user.id = :userId AND ts.date >= :since")
    Integer countTrainingSetsSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT COALESCE(SUM(ts.weight * ts.reps), 0.0) FROM TrainingSet ts WHERE ts.session.user.id = :userId AND ts.date >= :since")
    Double findTotalTonnageSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT MAX(ts.e1rm) FROM TrainingSet ts WHERE ts.session.user.id = :userId AND ts.date >= :since")
    Double findBestE1RM(@Param("userId") Long userId, @Param("since") LocalDate since);
}
