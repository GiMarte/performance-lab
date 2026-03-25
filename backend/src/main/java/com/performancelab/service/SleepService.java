package com.performancelab.service;

import com.performancelab.dto.SleepRequest;
import com.performancelab.model.SleepEntry;
import com.performancelab.model.User;
import com.performancelab.repository.SleepEntryRepository;
import com.performancelab.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SleepService {

    private final SleepEntryRepository sleepEntryRepository;
    private final UserRepository userRepository;

    public SleepEntry create(String username, SleepRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        SleepEntry entry = SleepEntry.builder()
                .user(user)
                .hoursSlept(request.getHoursSlept())
                .quality(request.getQuality())
                .date(request.getDate())
                .build();

        return sleepEntryRepository.save(entry);
    }

    @Transactional(readOnly = true)
    public List<SleepEntry> getAll(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return sleepEntryRepository.findByUserIdOrderByDateDesc(user.getId());
    }

    @Transactional(readOnly = true)
    public List<SleepEntry> getByDateRange(String username, LocalDate start, LocalDate end) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return sleepEntryRepository.findByUserIdAndDateBetweenOrderByDateDesc(user.getId(), start, end);
    }

    public void delete(String username, Long id) {
        SleepEntry entry = sleepEntryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sleep entry not found"));
        if (!entry.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized");
        }
        sleepEntryRepository.delete(entry);
    }
}
