package com.performancelab.service;

import com.performancelab.dto.ReactionTimeRequest;
import com.performancelab.model.ReactionTimeEntry;
import com.performancelab.model.User;
import com.performancelab.repository.ReactionTimeEntryRepository;
import com.performancelab.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReactionTimeService {

    private final ReactionTimeEntryRepository reactionTimeEntryRepository;
    private final UserRepository userRepository;

    public ReactionTimeEntry create(String username, ReactionTimeRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ReactionTimeEntry entry = ReactionTimeEntry.builder()
                .user(user)
                .reactionTimeMs(request.getReactionTimeMs())
                .date(request.getDate())
                .build();

        return reactionTimeEntryRepository.save(entry);
    }

    public List<ReactionTimeEntry> getAll(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return reactionTimeEntryRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    public List<ReactionTimeEntry> getByDateRange(String username, LocalDate start, LocalDate end) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return reactionTimeEntryRepository.findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end);
    }

    public void delete(String username, Long id) {
        ReactionTimeEntry entry = reactionTimeEntryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reaction time entry not found"));
        if (!entry.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized");
        }
        reactionTimeEntryRepository.delete(entry);
    }
}
