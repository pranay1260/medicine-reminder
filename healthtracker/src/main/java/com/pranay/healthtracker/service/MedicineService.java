package com.pranay.healthtracker.service;

import com.pranay.healthtracker.model.Medicine;
import com.pranay.healthtracker.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class MedicineService {

    @Autowired
    private MedicineRepository repo;

    // Get all medicines
    public List<Medicine> getAllMedicines() {
        return repo.findAll();
    }

    // Add medicine
    public Medicine addMedicine(Medicine med) {
        return repo.save(med);
    }

    // Mark as taken
    public Medicine markAsTaken(Long id) {
        Medicine med = repo.findById(id).orElseThrow();
        med.setTaken(true);
        return repo.save(med);
    }

    // Delete medicine
    public void deleteMedicine(Long id) {
        repo.deleteById(id);
    }

    // Get pending medicines
    public List<Medicine> getPendingMedicines() {
        return repo.findByTaken(false);
    }

    // Dashboard stats
    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("total", repo.count());
        stats.put("taken", (long) repo.findByTaken(true).size());
        stats.put("pending", (long) repo.findByTaken(false).size());
        return stats;
    }
}