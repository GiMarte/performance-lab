package com.performancelab.controller;

import com.performancelab.dto.FocusRequest;
import com.performancelab.model.FocusEntry;
import com.performancelab.service.FocusService;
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
@RequestMapping("/api/focus")
@RequiredArgsConstructor
public class FocusController {

    private final FocusService focusService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody FocusRequest request, Authentication auth) {
        FocusEntry f = focusService.create(auth.getName(), request);
        return ResponseEntity.ok(Map.of(
                "id", f.getId(),
                "score", f.getScore(),
                "durationMinutes", f.getDurationMinutes() != null ? f.getDurationMinutes() : 0,
                "notes", f.getNotes() != null ? f.getNotes() : "",
                "date", f.getDate().toString()
        ));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAll(Authentication auth,
            @RequestParam(name = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(name = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        List<FocusEntry> entries;
        if (start != null && end != null) {
            entries = focusService.getByDateRange(auth.getName(), start, end);
        } else {
            entries = focusService.getAll(auth.getName());
        }
        return ResponseEntity.ok(entries.stream().map(this::mapEntry).collect(java.util.stream.Collectors.toList()));
    }

    private Map<String, Object> mapEntry(FocusEntry f) {
        return Map.of(
                "id", f.getId(),
                "score", f.getScore(),
                "durationMinutes", f.getDurationMinutes() != null ? f.getDurationMinutes() : 0,
                "notes", f.getNotes() != null ? f.getNotes() : "",
                "date", f.getDate().toString()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        focusService.delete(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }
}
