package com.pranay.healthtracker.controller;

import com.pranay.healthtracker.model.*;
import com.pranay.healthtracker.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/stats")
public class StatsController {

    @Autowired ReminderRepository reminderRepository;
    @Autowired MedicineTakenRepository medicineTakenRepository;

    @GetMapping("/monthly/{medicineId}")
    public ResponseEntity<?> getMonthlyStats(@PathVariable Long medicineId) {
        List<Reminder> reminders = reminderRepository.findByMedicineId(medicineId);
        if (reminders.isEmpty()) return ResponseEntity.ok(Map.of("taken", 0, "total", 31));

        List<Long> ids = reminders.stream().map(Reminder::getId).collect(Collectors.toList());
        List<MedicineTaken> history = medicineTakenRepository.findByReminderIdIn(ids);
        long taken = history.stream().filter(h -> h.getStatus() == TakenStatus.TAKEN).count();
        return ResponseEntity.ok(Map.of("taken", taken, "total", 31));
    }
}
