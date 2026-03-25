package com.performancelab.controller;

import com.performancelab.dto.ReactionTimeRequest;
import com.performancelab.model.ReactionTimeEntry;
import com.performancelab.service.ReactionTimeService;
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
@RequestMapping("/api/reaction-time")
@RequiredArgsConstructor
public class ReactionTimeController {

    private final ReactionTimeService reactionTimeService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody ReactionTimeRequest request, Authentication auth) {
        ReactionTimeEntry r = reactionTimeService.create(auth.getName(), request);
        return ResponseEntity.ok(Map.of(
                "id", r.getId(),
                "reactionTimeMs", r.getReactionTimeMs(),
                "date", r.getDate().toString()
        ));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAll(Authentication auth,
            @RequestParam(name = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(name = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        List<ReactionTimeEntry> entries;
        if (start != null && end != null) {
            entries = reactionTimeService.getByDateRange(auth.getName(), start, end);
        } else {
            entries = reactionTimeService.getAll(auth.getName());
        }
        return ResponseEntity.ok(entries.stream().map(this::mapEntry).collect(java.util.stream.Collectors.toList()));
    }

    private Map<String, Object> mapEntry(ReactionTimeEntry r) {
        return Map.of(
                "id", r.getId(),
                "reactionTimeMs", r.getReactionTimeMs(),
                "date", r.getDate().toString()
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        reactionTimeService.delete(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }
}
