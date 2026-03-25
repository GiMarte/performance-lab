package com.performancelab.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class FocusRequest {
    @NotNull @Min(1) @Max(10)
    private Integer score;
    private Integer durationMinutes;
    private String notes;
    @NotNull
    private LocalDate date;
}
