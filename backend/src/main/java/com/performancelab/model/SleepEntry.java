package com.performancelab.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "sleep_entries", indexes = {
    @Index(name = "idx_sleep_entries_user_id", columnList = "user_id"),
    @Index(name = "idx_sleep_entries_user_date", columnList = "user_id, date")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class SleepEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User user;

    @Column(name = "hours_slept", nullable = false)
    private Double hoursSlept;

    @Column(nullable = false)
    private Integer quality; // 1-10

    @Column(nullable = false)
    private LocalDate date;
}
