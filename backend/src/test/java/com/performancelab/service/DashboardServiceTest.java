package com.performancelab.service;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.assertEquals;

class DashboardServiceTest {

    @Test
    void sevenDayDashboardPeriodStartsFromCurrentMonday() {
        LocalDate today = LocalDate.of(2026, 3, 25); // Wednesday

        assertEquals(
                LocalDate.of(2026, 3, 23),
                DashboardService.resolveSinceDate(7, today)
        );
    }

    @Test
    void nonSevenDayPeriodsKeepRollingWindowBehavior() {
        LocalDate today = LocalDate.of(2026, 3, 25);

        assertEquals(LocalDate.of(2026, 2, 23), DashboardService.resolveSinceDate(30, today));
        assertEquals(LocalDate.of(2000, 1, 1), DashboardService.resolveSinceDate(0, today));
    }
}
