package com.performancelab.controller;

import com.performancelab.dto.WorkoutRequest;
import com.performancelab.model.Workout;
import com.performancelab.service.WorkoutService;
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
@RequestMapping("/api/workouts")
@RequiredArgsConstructor
public class WorkoutController {

    private final WorkoutService workoutService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> create(@Valid @RequestBody WorkoutRequest request, Authentication auth) {
        Workout w = workoutService.create(auth.getName(), request);
        return ResponseEntity.ok(Map.of(
                "id", w.getId(),
                "type", w.getType(),
                "durationMinutes", w.getDurationMinutes(),
                "caloriesBurned", w.getCaloriesBurned() != null ? w.getCaloriesBurned() : 0,
                "notes", w.getNotes() != null ? w.getNotes() : "",
                "date", w.getDate().toString()
        ));
    }

    @GetMapping
    public ResponseEntity<List<Workout>> getAll(Authentication auth,
            @RequestParam(name = "start", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam(name = "end", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        if (start != null && end != null) {
            return ResponseEntity.ok(workoutService.getByDateRange(auth.getName(), start, end));
        }
        return ResponseEntity.ok(workoutService.getAll(auth.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Authentication auth) {
        workoutService.delete(auth.getName(), id);
        return ResponseEntity.noContent().build();
    }
}
