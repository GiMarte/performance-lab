package com.performancelab.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "readiness_entries")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ReadinessEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User user;

    @Column(nullable = false)
    private LocalDate date;

    @Column(name = "energy_score", nullable = false)
    private Integer energyScore;

    @Column(name = "sleep_score", nullable = false)
    private Integer sleepScore;

    @Column(name = "doms_score", nullable = false)
    private Integer domsScore;

    /** Global readiness = average of energy, sleep, doms */
    @Column(name = "global_score", nullable = false)
    private Double globalScore;

    @PrePersist
    public void prePersist() {
        if (energyScore != null && sleepScore != null && domsScore != null) {
            this.globalScore = (energyScore + sleepScore + (11 - domsScore)) / 3.0;
        }
    }
}
