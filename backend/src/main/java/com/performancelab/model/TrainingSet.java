package com.performancelab.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "training_sets", indexes = {
    @Index(name = "idx_training_sets_session_id", columnList = "session_id"),
    @Index(name = "idx_training_sets_date", columnList = "date"),
    @Index(name = "idx_training_sets_exercise_name", columnList = "exercise_name")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TrainingSet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private TrainingSession session;

    @Column(name = "exercise_name", nullable = false)
    private String exerciseName;

    @Column(name = "primary_muscle", nullable = false)
    private String primaryMuscle;

    @Column(name = "secondary_muscle")
    private String secondaryMuscle;

    @Enumerated(EnumType.STRING)
    @Column(name = "biomechanical_profile")
    private BiomechanicalProfile biomechanicalProfile;

    @Enumerated(EnumType.STRING)
    @Column(name = "neural_impact")
    private NeuralImpact neuralImpact;

    @Column(nullable = false)
    private Double weight;

    @Column(nullable = false)
    private Integer reps;

    @Column(nullable = false)
    private Integer rir;

    @Column(name = "rest_seconds")
    private Integer restSeconds;

    @Enumerated(EnumType.STRING)
    @Column(name = "quality_tag", columnDefinition = "varchar(50)")
    private QualityTag qualityTag;

    /** Estimated 1RM auto-calculated via Epley: weight × (1 + reps/30) */
    @Column(name = "e1rm", nullable = false)
    private Double e1rm;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    /** User-defined display order within a day (null = unordered, sorted last) */
    @Column(name = "sort_order")
    private Integer sortOrder;

    @PrePersist
    public void prePersist() {
        if (timestamp == null) {
            timestamp = LocalDateTime.now();
        }
        // Auto-calculate e1RM using Epley formula
        if (weight != null && reps != null && reps > 0) {
            this.e1rm = weight * (1.0 + reps / 30.0);
        }
    }
}
