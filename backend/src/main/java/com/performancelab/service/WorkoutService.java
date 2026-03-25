package com.performancelab.service;

import com.performancelab.dto.WorkoutRequest;
import com.performancelab.model.User;
import com.performancelab.model.Workout;
import com.performancelab.repository.UserRepository;
import com.performancelab.repository.WorkoutRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkoutService {

    private final WorkoutRepository workoutRepository;
    private final UserRepository userRepository;

    public Workout create(String username, WorkoutRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Workout workout = Workout.builder()
                .user(user)
                .type(request.getType())
                .durationMinutes(request.getDurationMinutes())
                .caloriesBurned(request.getCaloriesBurned())
                .notes(request.getNotes())
                .date(request.getDate())
                .build();

        return workoutRepository.save(workout);
    }

    public List<Workout> getAll(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return workoutRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    public List<Workout> getByDateRange(String username, LocalDate start, LocalDate end) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return workoutRepository.findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end);
    }

    public void delete(String username, Long id) {
        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workout not found"));
        if (!workout.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized");
        }
        workoutRepository.delete(workout);
    }
}
