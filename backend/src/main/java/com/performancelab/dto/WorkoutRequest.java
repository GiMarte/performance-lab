package com.performancelab.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class WorkoutRequest {
    @NotBlank
    private String type;
    @NotNull
    private Integer durationMinutes;
    private Integer caloriesBurned;
    private String notes;
    @NotNull
    private LocalDate date;
}
