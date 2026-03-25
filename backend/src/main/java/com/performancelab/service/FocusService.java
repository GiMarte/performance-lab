package com.performancelab.service;

import com.performancelab.dto.FocusRequest;
import com.performancelab.model.FocusEntry;
import com.performancelab.model.User;
import com.performancelab.repository.FocusEntryRepository;
import com.performancelab.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FocusService {

    private final FocusEntryRepository focusEntryRepository;
    private final UserRepository userRepository;

    public FocusEntry create(String username, FocusRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        FocusEntry entry = FocusEntry.builder()
                .user(user)
                .score(request.getScore())
                .durationMinutes(request.getDurationMinutes())
                .notes(request.getNotes())
                .date(request.getDate())
                .build();

        return focusEntryRepository.save(entry);
    }

    @Transactional(readOnly = true)
    public List<FocusEntry> getAll(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return focusEntryRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    @Transactional(readOnly = true)
    public List<FocusEntry> getByDateRange(String username, LocalDate start, LocalDate end) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return focusEntryRepository.findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end);
    }

    public void delete(String username, Long id) {
        FocusEntry entry = focusEntryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Focus entry not found"));
        if (!entry.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized");
        }
        focusEntryRepository.delete(entry);
    }
}
