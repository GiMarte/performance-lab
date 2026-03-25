package com.performancelab.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class TrainingSessionRequest {
    @NotNull
    private LocalDate date;
    @Min(1) @Max(10)
    private Integer readinessScore;
    private String notes;
    private List<TrainingSetRequest> sets;
}
