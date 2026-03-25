package com.performancelab.controller;

import com.performancelab.dto.SleepRequest;
import com.performancelab.model.SleepEntry;
import com.performancelab.service.SleepService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/sleep")
@RequiredArgsConstructor
public class SleepController {

    private final SleepService sleepService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody SleepRequest request, Authentication auth) {
        SleepEntry s = sleepService.create(auth.getName(), request);
        return ResponseEntity.ok(Map.of(
                "id", s.getId(),
                "hoursSlept", s.getHoursSlept(),
                "quality", s.getQuality(),
                "date", s.getDate().toString()
        ));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAll(Authentication auth,
            @RequestParam(name = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(name = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        List<SleepEntry> entries;
        if (start != null && end != null) {
            entries = sleepService.getByDateRange(auth.getName(), start, end);
        } else {
            entries = sleepService.getAll(auth.getName());
        }
        return ResponseEntity.ok(entries.stream().map(this::mapEntry).collect(java.util.stream.Collectors.toList()));
    }

    private Map<String, Object> mapEntry(SleepEntry s) {
        return Map.of(
                "id", s.getId(),
                "hoursSlept", s.getHoursSlept(),
                "quality", s.getQuality(),
                "date", s.getDate().toString()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        sleepService.delete(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }
}
