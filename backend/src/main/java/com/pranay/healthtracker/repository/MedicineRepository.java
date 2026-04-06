package com.pranay.healthtracker.repository;

import com.pranay.healthtracker.model.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {
}