package com.performancelab.controller;

import com.performancelab.dto.ReorderRequest;
import com.performancelab.dto.TrainingSessionRequest;
import com.performancelab.dto.TrainingSetBatchRequest;
import com.performancelab.dto.TrainingSetRequest;
import com.performancelab.model.TrainingSession;
import com.performancelab.model.TrainingSet;
import com.performancelab.service.TrainingSessionService;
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
@RequestMapping("/api/training")
@RequiredArgsConstructor
public class TrainingController {

    private final TrainingSessionService sessionService;

    /* ──── Sessions ──── */

    @PostMapping("/sessions")
    public ResponseEntity<Map<String, Object>> createSession(
            @Valid @RequestBody TrainingSessionRequest request, Authentication auth) {
        TrainingSession s = sessionService.createSession(auth.getName(), request);
        return ResponseEntity.ok(mapSession(s));
    }

    @GetMapping("/sessions")
    public ResponseEntity<List<Map<String, Object>>> getSessions(
            Authentication auth,
            @RequestParam(name = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(name = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        List<TrainingSession> sessions;
        if (start != null && end != null) {
            sessions = sessionService.getSessionsByDateRange(auth.getName(), start, end);
        } else {
            sessions = sessionService.getAllSessions(auth.getName());
        }
        return ResponseEntity.ok(sessions.stream().map(this::mapSession).collect(Collectors.toList()));
    }

    @DeleteMapping("/sessions/{id}")
    public ResponseEntity<Void> deleteSession(@PathVariable Long id, Authentication auth) {
        sessionService.deleteSession(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }

    /* ──── Sets ──── */

    @PostMapping("/sessions/{sessionId}/sets")
    public ResponseEntity<Map<String, Object>> addSetToSession(
            @PathVariable Long sessionId,
            @Valid @RequestBody TrainingSetRequest request, Authentication auth) {
        TrainingSet ts = sessionService.addSet(auth.getName(), sessionId, request);
        return ResponseEntity.ok(mapSet(ts));
    }

    @PostMapping("/sets")
    public ResponseEntity<Map<String, Object>> addSet(
            @Valid @RequestBody TrainingSetRequest request, Authentication auth) {
        TrainingSet ts = sessionService.addSetAutoSession(auth.getName(), request);
        return ResponseEntity.ok(mapSet(ts));
    }

    @PostMapping("/sets/batch")
    public ResponseEntity<List<Map<String, Object>>> addBatchSet(
            @Valid @RequestBody TrainingSetBatchRequest request, Authentication auth) {
        List<TrainingSet> sets = sessionService.addSetsAutoSession(auth.getName(), request);
        return ResponseEntity.ok(sets.stream().map(this::mapSet).collect(Collectors.toList()));
    }

    @GetMapping("/sets")
    public ResponseEntity<List<Map<String, Object>>> getSets(
            Authentication auth,
            @RequestParam(name = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(name = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end,
            @RequestParam(name = "exercise", required = false) String exercise) {
        List<TrainingSet> sets;
        if (exercise != null && !exercise.isBlank()) {
            sets = sessionService.getSetsByExercise(auth.getName(), exercise);
        } else if (start != null && end != null) {
            sets = sessionService.getSetsByDateRange(auth.getName(), start, end);
        } else {
            sets = sessionService.getAllSets(auth.getName());
        }
        return ResponseEntity.ok(sets.stream().map(this::mapSet).collect(Collectors.toList()));
    }

    @DeleteMapping("/sets/{id}")
    public ResponseEntity<Void> deleteSet(@PathVariable Long id, Authentication auth) {
        sessionService.deleteSet(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/sets/reorder")
    public ResponseEntity<Void> reorderSets(
            @Valid @RequestBody List<ReorderRequest> items, Authentication auth) {
        sessionService.reorderSets(auth.getName(), items);
        return ResponseEntity.noContent().build();
    }

    /* ──── Mappers ──── */

    private Map<String, Object> mapSession(TrainingSession s) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", s.getId());
        m.put("date", s.getDate().toString());
        m.put("readinessScore", s.getReadinessScore());
        m.put("notes", s.getNotes() != null ? s.getNotes() : "");
        m.put("sets", s.getSets().stream().map(this::mapSet).collect(Collectors.toList()));
        return m;
    }

    private Map<String, Object> mapSet(TrainingSet ts) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", ts.getId());
        m.put("exerciseName", ts.getExerciseName());
        m.put("primaryMuscle", ts.getPrimaryMuscle());
        m.put("secondaryMuscle", ts.getSecondaryMuscle());
        m.put("biomechanicalProfile", ts.getBiomechanicalProfile() != null ? ts.getBiomechanicalProfile().name() : null);
        m.put("neuralImpact", ts.getNeuralImpact() != null ? ts.getNeuralImpact().name() : null);
        m.put("weight", ts.getWeight());
        m.put("reps", ts.getReps());
        m.put("rir", ts.getRir());
        m.put("restSeconds", ts.getRestSeconds());
        m.put("qualityTag", ts.getQualityTag() != null ? ts.getQualityTag().name() : null);
        m.put("e1rm", Math.round(ts.getE1rm() * 100.0) / 100.0);
        m.put("date", ts.getDate().toString());
        m.put("timestamp", ts.getTimestamp().toString());
        m.put("sortOrder", ts.getSortOrder());
        return m;
    }
}
