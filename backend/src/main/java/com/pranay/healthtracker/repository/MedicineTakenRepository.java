package com.pranay.healthtracker.repository;

import com.pranay.healthtracker.model.MedicineTaken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;

public interface MedicineTakenRepository extends JpaRepository<MedicineTaken, Long> {
    List<MedicineTaken> findByReminderId(Long reminderId);
    List<MedicineTaken> findByReminderIdIn(List<Long> reminderIds);

    @Query("SELECT mt FROM MedicineTaken mt WHERE mt.reminder.id IN :ids AND mt.takenAt >= :start AND mt.takenAt < :end")
    List<MedicineTaken> findByReminderIdInAndDate(
        @Param("ids") List<Long> ids,
        @Param("start") LocalDateTime start,
        @Param("end") LocalDateTime end
    );
}
