package com.pranay.healthtracker.model;

import jakarta.persistence.*;

@Entity
public class Medicine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String dosage;
    private String time;
    private boolean taken;

    // Constructor
    public Medicine() {}

    // Getters
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDosage() { return dosage; }
    public String getTime() { return time; }
    public boolean isTaken() { return taken; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setDosage(String dosage) { this.dosage = dosage; }
    public void setTime(String time) { this.time = time; }
    public void setTaken(boolean taken) { this.taken = taken; }
}