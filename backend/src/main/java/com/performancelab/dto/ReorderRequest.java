package com.performancelab.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class ReorderRequest {
    @NotNull
    private Long id;
    @NotNull
    private Integer sortOrder;
}
