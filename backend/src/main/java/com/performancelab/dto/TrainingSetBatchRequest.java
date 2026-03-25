package com.performancelab.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class TrainingSetBatchRequest {
    @NotNull
    @Valid
    private TrainingSetRequest setRequest;
    
    @NotNull
    @Min(1)
    private Integer count;
}
