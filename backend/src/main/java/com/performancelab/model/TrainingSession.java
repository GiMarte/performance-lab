package com.performancelab.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "training_sessions", indexes = {
    @Index(name = "idx_training_sessions_user_id", columnList = "user_id"),
    @Index(name = "idx_training_sessions_user_date", columnList = "user_id, date")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TrainingSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User user;

    @Column(nullable = false)
    private LocalDate date;

    @Column(name = "readiness_score")
    private Integer readinessScore;

    private String notes;

    @OneToMany(mappedBy = "session", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<TrainingSet> sets = new ArrayList<>();
}
