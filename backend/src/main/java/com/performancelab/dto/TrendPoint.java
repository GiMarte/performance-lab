package com.performancelab.dto;

import lombok.*;
import java.time.LocalDate;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TrendPoint {
    private LocalDate date;
    private Double value;
}
