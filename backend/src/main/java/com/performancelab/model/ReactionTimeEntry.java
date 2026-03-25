package com.performancelab.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "reaction_time_entries", indexes = {
    @Index(name = "idx_reaction_time_entries_user_id", columnList = "user_id"),
    @Index(name = "idx_reaction_time_entries_user_date", columnList = "user_id, date")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ReactionTimeEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User user;

    @Column(name = "reaction_time_ms", nullable = false)
    private Integer reactionTimeMs;

    @Column(nullable = false)
    private LocalDate date;
}
