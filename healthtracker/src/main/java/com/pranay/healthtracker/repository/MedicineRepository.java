package com.pranay.healthtracker.repository;

import com.pranay.healthtracker.model.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {

    List<Medicine> findByTaken(boolean taken);

}