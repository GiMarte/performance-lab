package com.performancelab.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "focus_entries", indexes = {
    @Index(name = "idx_focus_entries_user_id", columnList = "user_id"),
    @Index(name = "idx_focus_entries_user_date", columnList = "user_id, date")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class FocusEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private User user;

    @Column(nullable = false)
    private Integer score; // 1-10

    @Column(name = "duration_minutes")
    private Integer durationMinutes;

    private String notes;

    @Column(nullable = false)
    private LocalDate date;
}
