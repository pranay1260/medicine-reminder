package com.pranay.healthtracker.repository;

import com.pranay.healthtracker.model.Reminder;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReminderRepository extends JpaRepository<Reminder, Long> {
    List<Reminder> findByMedicineId(Long medicineId);
}
