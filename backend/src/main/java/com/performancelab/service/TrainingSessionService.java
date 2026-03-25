package com.performancelab.service;

import com.performancelab.dto.ReorderRequest;
import com.performancelab.dto.TrainingSessionRequest;
import com.performancelab.dto.TrainingSetBatchRequest;
import com.performancelab.dto.TrainingSetRequest;
import com.performancelab.model.*;
import com.performancelab.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TrainingSessionService {

    private final TrainingSessionRepository sessionRepository;
    private final TrainingSetRepository setRepository;
    private final UserRepository userRepository;

    @Transactional
    public TrainingSession createSession(String username, TrainingSessionRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        TrainingSession session = TrainingSession.builder()
                .user(user)
                .date(request.getDate())
                .readinessScore(request.getReadinessScore())
                .notes(request.getNotes())
                .build();

        session = sessionRepository.save(session);

        if (request.getSets() != null) {
            for (TrainingSetRequest setReq : request.getSets()) {
                addSetToSession(session, setReq);
            }
        }

        return session;
    }

    @Transactional
    public TrainingSet addSet(String username, Long sessionId, TrainingSetRequest request) {
        TrainingSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));
        if (!session.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized");
        }
        return addSetToSession(session, request);
    }

    @Transactional
    public TrainingSet addSetAutoSession(String username, TrainingSetRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Find or create a session for this date
        List<TrainingSession> sessions = sessionRepository.findByUserIdAndDate(user.getId(), request.getDate());
        TrainingSession session;
        if (sessions.isEmpty()) {
            session = TrainingSession.builder()
                    .user(user)
                    .date(request.getDate())
                    .build();
            session = sessionRepository.save(session);
        } else {
            session = sessions.get(0);
        }

        return addSetToSession(session, request);
    }

    @Transactional
    public List<TrainingSet> addSetsAutoSession(String username, TrainingSetBatchRequest batchRequest) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Find or create a session for this date
        List<TrainingSession> sessions = sessionRepository.findByUserIdAndDate(user.getId(), batchRequest.getSetRequest().getDate());
        TrainingSession session;
        if (sessions.isEmpty()) {
            session = TrainingSession.builder()
                    .user(user)
                    .date(batchRequest.getSetRequest().getDate())
                    .build();
            session = sessionRepository.save(session);
        } else {
            session = sessions.get(0);
        }

        final TrainingSession finalSession = session;
        return java.util.stream.IntStream.range(0, batchRequest.getCount())
                .mapToObj(i -> addSetToSession(finalSession, batchRequest.getSetRequest()))
                .collect(java.util.stream.Collectors.toList());
    }

    private TrainingSet addSetToSession(TrainingSession session, TrainingSetRequest req) {
        BiomechanicalProfile profile = null;
        if (req.getBiomechanicalProfile() != null && !req.getBiomechanicalProfile().isBlank()) {
            try {
                profile = BiomechanicalProfile.valueOf(req.getBiomechanicalProfile().toUpperCase());
            } catch (IllegalArgumentException ignored) {}
        }

        NeuralImpact impact = null;
        if (req.getNeuralImpact() != null && !req.getNeuralImpact().isBlank()) {
            try {
                impact = NeuralImpact.valueOf(req.getNeuralImpact().toUpperCase());
            } catch (IllegalArgumentException ignored) {}
        }

        QualityTag qualityTag = null;
        if (req.getQualityTag() != null && !req.getQualityTag().isBlank()) {
            try {
                qualityTag = QualityTag.valueOf(req.getQualityTag().toUpperCase());
            } catch (IllegalArgumentException ignored) {}
        }

        // Calculate e1RM via Epley formula
        double e1rm = req.getWeight() * (1.0 + req.getReps() / 30.0);

        TrainingSet set = TrainingSet.builder()
                .session(session)
                .exerciseName(req.getExerciseName())
                .primaryMuscle(req.getPrimaryMuscle())
                .secondaryMuscle(req.getSecondaryMuscle())
                .biomechanicalProfile(profile)
                .neuralImpact(impact)
                .weight(req.getWeight())
                .reps(req.getReps())
                .rir(req.getRir())
                .restSeconds(req.getRestSeconds())
                .qualityTag(qualityTag)
                .e1rm(e1rm)
                .date(req.getDate())
                .timestamp(LocalDateTime.now())
                .build();

        return setRepository.save(set);
    }

    @Transactional(readOnly = true)
    public List<TrainingSession> getAllSessions(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return sessionRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    @Transactional(readOnly = true)
    public List<TrainingSession> getSessionsByDateRange(String username, LocalDate start, LocalDate end) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return sessionRepository.findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end);
    }

    @Transactional(readOnly = true)
    public List<TrainingSet> getAllSets(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        List<TrainingSet> sets = setRepository.findAllByUserId(user.getId());
        sortSets(sets);
        return sets;
    }

    @Transactional(readOnly = true)
    public List<TrainingSet> getSetsByDateRange(String username, LocalDate start, LocalDate end) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        List<TrainingSet> sets = setRepository.findByUserIdAndDateRange(user.getId(), start, end);
        sortSets(sets);
        return sets;
    }

    /**
     * Reorder sets for a user: assigns new sortOrder values and persists them.
     * Only the sets explicitly listed are updated; ownership is verified for each.
     */
    @Transactional
    public void reorderSets(String username, List<ReorderRequest> items) {
        for (ReorderRequest r : items) {
            TrainingSet ts = setRepository.findById(r.getId())
                    .orElseThrow(() -> new RuntimeException("Set not found: " + r.getId()));
            if (!ts.getSession().getUser().getUsername().equals(username)) {
                throw new RuntimeException("Unauthorized");
            }
            ts.setSortOrder(r.getSortOrder());
        }
    }

    /** date DESC → sortOrder ASC nulls-first → timestamp DESC */
    private void sortSets(List<TrainingSet> sets) {
        sets.sort((a, b) -> {
            int d = b.getDate().compareTo(a.getDate());
            if (d != 0) return d;
            int sa = a.getSortOrder() != null ? a.getSortOrder() : Integer.MIN_VALUE;
            int sb = b.getSortOrder() != null ? b.getSortOrder() : Integer.MIN_VALUE;
            if (sa != sb) return Integer.compare(sa, sb);
            return b.getTimestamp().compareTo(a.getTimestamp());
        });
    }

    @Transactional(readOnly = true)
    public List<TrainingSet> getSetsByExercise(String username, String exerciseName) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return setRepository.findByUserIdAndExerciseName(user.getId(), exerciseName);
    }

    @Transactional
    public void deleteSet(String username, Long setId) {
        TrainingSet set = setRepository.findById(setId)
                .orElseThrow(() -> new RuntimeException("Set not found"));
        if (!set.getSession().getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized");
        }
        setRepository.delete(set);
    }

    @Transactional
    public void deleteSession(String username, Long sessionId) {
        TrainingSession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));
        if (!session.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized");
        }
        sessionRepository.delete(session);
    }
}
