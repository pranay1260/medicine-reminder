package com.pranay.healthtracker.model;

import jakarta.persistence.*;

@Entity
@Table(name = "medicines")
public class Medicine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Enumerated(EnumType.STRING)
    private MedicineType type;

    private String cause;
    private String capSizeMg;

    public Medicine() {}

    public Long getId() { return id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public MedicineType getType() { return type; }
    public void setType(MedicineType type) { this.type = type; }
    public String getCause() { return cause; }
    public void setCause(String cause) { this.cause = cause; }
    public String getCapSizeMg() { return capSizeMg; }
    public void setCapSizeMg(String capSizeMg) { this.capSizeMg = capSizeMg; }
}