package com.performancelab.dto;

import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DashboardSummary {
    // Period-based averages
    private Double avgWorkoutDuration;
    private Double avgSleepHours;
    private Double avgSleepQuality;
    private Double avgFocusScore;
    private Double avgReactionTimeMs;
    private Integer totalWorkouts;
    private Integer totalSleepEntries;
    private Integer totalFocusEntries;
    private Integer totalReactionTests;
    // Training metrics (period-based)
    private Integer totalTrainingSets;
    private Double totalTonnage;
    // All-time personal records
    private Integer bestReactionTimeMs;
    private Integer bestFocusScore;
    private Double bestSleepHours;
    private Double bestE1RM;
}
