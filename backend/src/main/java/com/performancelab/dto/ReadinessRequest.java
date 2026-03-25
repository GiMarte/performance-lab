package com.performancelab.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ReadinessRequest {
    @NotNull
    private LocalDate date;
    @NotNull @Min(1) @Max(10)
    private Integer energyScore;
    @NotNull @Min(1) @Max(10)
    private Integer sleepScore;
    @NotNull @Min(1) @Max(10)
    private Integer domsScore;
}
