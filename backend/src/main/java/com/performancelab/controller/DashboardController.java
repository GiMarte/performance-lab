package com.performancelab.controller;

import com.performancelab.dto.DashboardSummary;
import com.performancelab.dto.TrendPoint;
import com.performancelab.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/summary")
    public ResponseEntity<DashboardSummary> getSummary(
            Authentication auth,
            @RequestParam(name = "days", defaultValue = "7") int days) {
        return ResponseEntity.ok(dashboardService.getSummary(auth.getName(), days));
    }

    @GetMapping("/trends")
    public ResponseEntity<Map<String, List<TrendPoint>>> getTrends(
            Authentication auth,
            @RequestParam(name = "days", defaultValue = "30") int days) {
        return ResponseEntity.ok(dashboardService.getTrends(auth.getName(), days));
    }
}
