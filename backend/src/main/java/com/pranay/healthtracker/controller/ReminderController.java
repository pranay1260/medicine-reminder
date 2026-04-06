package com.pranay.healthtracker.controller;

import com.pranay.healthtracker.model.*;
import com.pranay.healthtracker.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/reminders")
public class ReminderController {

    @Autowired ReminderRepository reminderRepository;
    @Autowired MedicineRepository medicineRepository;
    @Autowired MedicineTakenRepository medicineTakenRepository;

    @GetMapping
    public List<Reminder> getAll() {
        return reminderRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Reminder reminder) {
        if (reminder.getMedicine() == null || reminder.getMedicine().getId() == null) {
            return ResponseEntity.badRequest().body("Medicine ID required");
        }
        Medicine medicine = medicineRepository.findById(reminder.getMedicine().getId()).orElseThrow();
        reminder.setMedicine(medicine);
        if (reminder.getStartDate() == null) reminder.setStartDate(LocalDate.now());
        return ResponseEntity.ok(reminderRepository.save(reminder));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!reminderRepository.existsById(id)) return ResponseEntity.notFound().build();
        medicineTakenRepository.findByReminderId(id).forEach(t -> medicineTakenRepository.delete(t));
        reminderRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/take")
    public ResponseEntity<?> markAsTaken(@PathVariable Long id) {
        Reminder reminder = reminderRepository.findById(id).orElseThrow();
        MedicineTaken taken = new MedicineTaken();
        taken.setReminder(reminder);
        taken.setTakenAt(LocalDateTime.now());
        taken.setStatus(TakenStatus.TAKEN);
        MedicineTaken saved = medicineTakenRepository.save(taken);
        return ResponseEntity.ok(saved);
    }

    /**
     * GET /api/reminders/day-status?date=2026-04-06
     * Returns for each reminder: whether it was taken or missed on given date
     */
    @GetMapping("/day-status")
    public ResponseEntity<?> getDayStatus(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {

        List<Reminder> reminders = reminderRepository.findAll();
        List<Long> ids = reminders.stream().map(Reminder::getId).collect(Collectors.toList());

        LocalDateTime start = date.atStartOfDay();
        LocalDateTime end = date.plusDays(1).atStartOfDay();

        List<MedicineTaken> takenOnDate = medicineTakenRepository.findByReminderIdInAndDate(ids, start, end);
        Map<Long, MedicineTaken> takenMap = new HashMap<>();
        for (MedicineTaken mt : takenOnDate) {
            takenMap.put(mt.getReminder().getId(), mt);
        }

        List<Map<String, Object>> result = reminders.stream().map(r -> {
            Map<String, Object> entry = new HashMap<>();
            entry.put("reminderId", r.getId());
            entry.put("medicineName", r.getMedicine() != null ? r.getMedicine().getName() : "");
            entry.put("medicineType", r.getMedicine() != null ? r.getMedicine().getType() : "");
            entry.put("scheduleTime", r.getScheduleTime());

            MedicineTaken mt = takenMap.get(r.getId());
            if (mt != null) {
                entry.put("status", mt.getStatus());
                entry.put("takenAt", mt.getTakenAt().toString());
            } else {
                int currentHour = LocalDateTime.now().getHour();
                boolean isToday = date.isEqual(LocalDate.now());
                boolean isPast = date.isBefore(LocalDate.now());

                String status = "PENDING";
                if (isPast) {
                    status = "MISSED";
                } else if (isToday) {
                    // Refine missed vs pending for today
                    ScheduleTime t = r.getScheduleTime();
                    if (t == ScheduleTime.AFTER_BREAKFAST && currentHour >= 11) status = "MISSED";
                    else if (t == ScheduleTime.AFTER_LUNCH && currentHour >= 16) status = "MISSED";
                    else if (t == ScheduleTime.AFTER_DINNER && currentHour >= 23) status = "MISSED";
                }
                entry.put("status", status);
                entry.put("takenAt", null);
            }
            return entry;
        }).collect(Collectors.toList());

        return ResponseEntity.ok(result);
    }

    /**
     * GET /api/reminders/tracking-summary
     * Returns global counts: total taken, missed, pending
     */
    @GetMapping("/tracking-summary")
    public ResponseEntity<?> getTrackingSummary() {
        List<Reminder> reminders = reminderRepository.findAll();
        List<Long> ids = reminders.stream().map(Reminder::getId).collect(Collectors.toList());
        List<MedicineTaken> allHistory = ids.isEmpty()
                ? List.of()
                : medicineTakenRepository.findByReminderIdIn(ids);

        long taken = allHistory.stream().filter(h -> h.getStatus() == TakenStatus.TAKEN).count();
        long missed = allHistory.stream().filter(h -> h.getStatus() == TakenStatus.MISSED).count();

        Map<String, Object> result = new HashMap<>();
        result.put("totalReminders", reminders.size());
        result.put("taken", taken);
        result.put("missed", missed);
        return ResponseEntity.ok(result);
    }
}
