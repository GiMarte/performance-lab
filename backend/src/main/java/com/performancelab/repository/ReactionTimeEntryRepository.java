package com.performancelab.repository;

import com.performancelab.model.ReactionTimeEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface ReactionTimeEntryRepository extends JpaRepository<ReactionTimeEntry, Long> {

    List<ReactionTimeEntry> findByUserIdOrderByDateDesc(Long userId);

    List<ReactionTimeEntry> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate start, LocalDate end);

    @Query("SELECT AVG(r.reactionTimeMs) FROM ReactionTimeEntry r WHERE r.user.id = :userId AND r.date >= :since")
    Double findAvgReactionTimeSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT COUNT(r) FROM ReactionTimeEntry r WHERE r.user.id = :userId AND r.date >= :since")
    Integer countSince(@Param("userId") Long userId, @Param("since") LocalDate since);

    @Query("SELECT MIN(r.reactionTimeMs) FROM ReactionTimeEntry r WHERE r.user.id = :userId AND r.date >= :since")
    Integer findBestReactionTime(@Param("userId") Long userId, @Param("since") LocalDate since);
}
