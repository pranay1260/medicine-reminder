package com.pranay.healthtracker.controller;

import com.pranay.healthtracker.model.Medicine;
import com.pranay.healthtracker.service.MedicineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin
@RequestMapping("/api/medicines")
public class MedicineController {

    @Autowired
    private MedicineService service;

    // Get all medicines
    @GetMapping
    public List<Medicine> getAll() {
        return service.getAllMedicines();
    }

    // Add medicine
    @PostMapping
    public Medicine addMedicine(@RequestBody Medicine med) {
        return service.addMedicine(med);
    }

    // Mark as taken
    @PutMapping("/{id}")
    public Medicine markTaken(@PathVariable Long id) {
        return service.markAsTaken(id);
    }

    // Delete medicine
    @DeleteMapping("/{id}")
    public void deleteMedicine(@PathVariable Long id) {
        service.deleteMedicine(id);
    }

    // Get pending medicines
    @GetMapping("/pending")
    public List<Medicine> getPending() {
        return service.getPendingMedicines();
    }

    // Dashboard stats
    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        return service.getStats();
    }
}