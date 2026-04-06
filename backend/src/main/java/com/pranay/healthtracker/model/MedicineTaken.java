package com.pranay.healthtracker.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "medicine_taken")
public class MedicineTaken {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "reminder_id")
    private Reminder reminder;

    private LocalDateTime takenAt;

    @Enumerated(EnumType.STRING)
    private TakenStatus status;

    public MedicineTaken() {}

    public Long getId() { return id; }
    public Reminder getReminder() { return reminder; }
    public void setReminder(Reminder reminder) { this.reminder = reminder; }
    public LocalDateTime getTakenAt() { return takenAt; }
    public void setTakenAt(LocalDateTime takenAt) { this.takenAt = takenAt; }
    public TakenStatus getStatus() { return status; }
    public void setStatus(TakenStatus status) { this.status = status; }
}
