package com.pranay.healthtracker.controller;

import com.pranay.healthtracker.model.Medicine;
import com.pranay.healthtracker.repository.MedicineRepository;
import com.pranay.healthtracker.repository.ReminderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/medicines")
public class MedicineController {

    @Autowired MedicineRepository medicineRepository;
    @Autowired ReminderRepository reminderRepository;

    @GetMapping
    public List<Medicine> getAll() {
        return medicineRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Medicine> create(@RequestBody Medicine medicine) {
        return ResponseEntity.ok(medicineRepository.save(medicine));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Medicine> getById(@PathVariable Long id) {
        return medicineRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (!medicineRepository.existsById(id)) return ResponseEntity.notFound().build();
        // Delete associated reminders first
        reminderRepository.findByMedicineId(id).forEach(r -> reminderRepository.delete(r));
        medicineRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}