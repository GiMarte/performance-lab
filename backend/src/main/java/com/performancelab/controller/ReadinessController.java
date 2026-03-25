package com.performancelab.controller;

import com.performancelab.dto.ReadinessRequest;
import com.performancelab.model.ReadinessEntry;
import com.performancelab.service.ReadinessService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/training/readiness")
@RequiredArgsConstructor
public class ReadinessController {

    private final ReadinessService readinessService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(
            @Valid @RequestBody ReadinessRequest request, Authentication auth) {
        ReadinessEntry entry = readinessService.create(auth.getName(), request);
        return ResponseEntity.ok(mapEntry(entry));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAll(
            Authentication auth,
            @RequestParam(name = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(name = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        List<ReadinessEntry> entries;
        if (start != null && end != null) {
            entries = readinessService.getByDateRange(auth.getName(), start, end);
        } else {
            entries = readinessService.getAll(auth.getName());
        }
        return ResponseEntity.ok(entries.stream().map(this::mapEntry).collect(Collectors.toList()));
    }

    @GetMapping("/today")
    public ResponseEntity<Map<String, Object>> getToday(Authentication auth) {
        return readinessService.getByDate(auth.getName(), LocalDate.now())
                .map(e -> ResponseEntity.ok(mapEntry(e)))
                .orElse(ResponseEntity.noContent().build());
    }

    private Map<String, Object> mapEntry(ReadinessEntry e) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", e.getId());
        m.put("date", e.getDate().toString());
        m.put("energyScore", e.getEnergyScore());
        m.put("sleepScore", e.getSleepScore());
        m.put("domsScore", e.getDomsScore());
        m.put("globalScore", Math.round(e.getGlobalScore() * 100.0) / 100.0);
        return m;
    }
}
