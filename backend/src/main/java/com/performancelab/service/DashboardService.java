package com.performancelab.service;

import com.performancelab.dto.DashboardSummary;
import com.performancelab.dto.TrendPoint;
import com.performancelab.model.*;
import com.performancelab.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserRepository userRepository;
    private final WorkoutRepository workoutRepository;
    private final SleepEntryRepository sleepEntryRepository;
    private final FocusEntryRepository focusEntryRepository;
    private final ReactionTimeEntryRepository reactionTimeEntryRepository;
    private final TrainingSetRepository trainingSetRepository;

    static LocalDate resolveSinceDate(int days, LocalDate today) {
        if (days == 0) {
            return LocalDate.of(2000, 1, 1);
        }
        if (days == 7) {
            return today.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        }
        return today.minusDays(days);
    }

    /** days=7/30/365 → last N days; days=0 → all time */
    @Transactional(readOnly = true)
    public DashboardSummary getSummary(String username, int days) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Long userId = user.getId();
        LocalDate since = resolveSinceDate(days, LocalDate.now());

        return DashboardSummary.builder()
                .avgWorkoutDuration(workoutRepository.findAvgDurationSince(userId, since))
                .avgSleepHours(sleepEntryRepository.findAvgHoursSince(userId, since))
                .avgSleepQuality(sleepEntryRepository.findAvgQualitySince(userId, since))
                .avgFocusScore(focusEntryRepository.findAvgScoreSince(userId, since))
                .avgReactionTimeMs(reactionTimeEntryRepository.findAvgReactionTimeSince(userId, since))
                .totalWorkouts(workoutRepository.countSince(userId, since))
                .totalSleepEntries(sleepEntryRepository.countSince(userId, since))
                .totalFocusEntries(focusEntryRepository.countSince(userId, since))
                .totalReactionTests(reactionTimeEntryRepository.countSince(userId, since))
                .totalTrainingSets(trainingSetRepository.countTrainingSetsSince(userId, since))
                .totalTonnage(trainingSetRepository.findTotalTonnageSince(userId, since))
                .bestReactionTimeMs(reactionTimeEntryRepository.findBestReactionTime(userId, since))
                .bestFocusScore(focusEntryRepository.findBestFocusScore(userId, since))
                .bestSleepHours(sleepEntryRepository.findBestSleepHours(userId, since))
                .bestE1RM(trainingSetRepository.findBestE1RM(userId, since))
                .build();
    }

    @Transactional(readOnly = true)
    public Map<String, List<TrendPoint>> getTrends(String username, int days) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Long userId = user.getId();
        LocalDate since = resolveSinceDate(days, LocalDate.now());

        Map<String, List<TrendPoint>> trends = new HashMap<>();

        // Workout duration trend
        List<Workout> workouts = workoutRepository.findByUserIdAndDateBetweenOrderByDateDesc(userId, since, LocalDate.now());
        trends.put("workoutDuration", workouts.stream()
                .collect(Collectors.groupingBy(Workout::getDate, Collectors.averagingInt(Workout::getDurationMinutes)))
                .entrySet().stream()
                .map(e -> TrendPoint.builder().date(e.getKey()).value(e.getValue()).build())
                .sorted(Comparator.comparing(TrendPoint::getDate))
                .collect(Collectors.toList()));

        // Sleep hours trend
        List<SleepEntry> sleepEntries = sleepEntryRepository.findByUserIdAndDateBetweenOrderByDateDesc(userId, since, LocalDate.now());
        trends.put("sleepHours", sleepEntries.stream()
                .collect(Collectors.groupingBy(SleepEntry::getDate, Collectors.averagingDouble(SleepEntry::getHoursSlept)))
                .entrySet().stream()
                .map(e -> TrendPoint.builder().date(e.getKey()).value(e.getValue()).build())
                .sorted(Comparator.comparing(TrendPoint::getDate))
                .collect(Collectors.toList()));

        // Sleep quality trend
        trends.put("sleepQuality", sleepEntries.stream()
                .collect(Collectors.groupingBy(SleepEntry::getDate, Collectors.averagingInt(SleepEntry::getQuality)))
                .entrySet().stream()
                .map(e -> TrendPoint.builder().date(e.getKey()).value(e.getValue()).build())
                .sorted(Comparator.comparing(TrendPoint::getDate))
                .collect(Collectors.toList()));

        // Focus score trend
        List<FocusEntry> focusEntries = focusEntryRepository.findByUserIdAndDateBetweenOrderByDateDesc(userId, since, LocalDate.now());
        trends.put("focusScore", focusEntries.stream()
                .collect(Collectors.groupingBy(FocusEntry::getDate, Collectors.averagingInt(FocusEntry::getScore)))
                .entrySet().stream()
                .map(e -> TrendPoint.builder().date(e.getKey()).value(e.getValue()).build())
                .sorted(Comparator.comparing(TrendPoint::getDate))
                .collect(Collectors.toList()));

        // Reaction time trend
        List<ReactionTimeEntry> reactionEntries = reactionTimeEntryRepository.findByUserIdAndDateBetweenOrderByDateDesc(userId, since, LocalDate.now());
        trends.put("reactionTime", reactionEntries.stream()
                .collect(Collectors.groupingBy(ReactionTimeEntry::getDate, Collectors.averagingInt(ReactionTimeEntry::getReactionTimeMs)))
                .entrySet().stream()
                .map(e -> TrendPoint.builder().date(e.getKey()).value(e.getValue()).build())
                .sorted(Comparator.comparing(TrendPoint::getDate))
                .collect(Collectors.toList()));

        return trends;
    }
}
