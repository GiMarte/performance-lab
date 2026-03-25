package com.performancelab.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ReactionTimeRequest {
    @NotNull
    private Integer reactionTimeMs;
    @NotNull
    private LocalDate date;
}
