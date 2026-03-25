package com.performancelab.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "exercises")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Exercise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(name = "primary_muscle", nullable = false)
    private String primaryMuscle;

    @Column(name = "secondary_muscle")
    private String secondaryMuscle;

    @Enumerated(EnumType.STRING)
    @Column(name = "biomechanical_profile", nullable = false)
    private BiomechanicalProfile biomechanicalProfile;

    @Enumerated(EnumType.STRING)
    @Column(name = "neural_impact", nullable = false)
    private NeuralImpact neuralImpact;
}
