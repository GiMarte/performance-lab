package com.performancelab.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class TrainingSetRequest {
    @NotBlank
    private String exerciseName;
    @NotBlank
    private String primaryMuscle;
    private String secondaryMuscle;
    private String biomechanicalProfile;
    private String neuralImpact;
    @NotNull @Min(0)
    private Double weight;
    @NotNull @Min(1)
    private Integer reps;
    @NotNull @Min(0)
    private Integer rir;
    private Integer restSeconds;
    private String qualityTag;
    @NotNull
    private LocalDate date;
}
