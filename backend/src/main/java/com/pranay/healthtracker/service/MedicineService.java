package com.pranay.healthtracker.service;

import com.pranay.healthtracker.model.Medicine;
import com.pranay.healthtracker.repository.MedicineRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MedicineService {

    @Autowired
    private MedicineRepository medicineRepository;

    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    public Optional<Medicine> getMedicineById(Long id) {
        return medicineRepository.findById(id);
    }

    public Medicine createMedicine(Medicine medicine) {
        return medicineRepository.save(medicine);
    }

    public Medicine updateMedicine(Long id, Medicine medicineDetails) {
        Medicine medicine = medicineRepository.findById(id).orElseThrow();
        medicine.setName(medicineDetails.getName());
        medicine.setType(medicineDetails.getType());
        medicine.setCause(medicineDetails.getCause());
        medicine.setCapSizeMg(medicineDetails.getCapSizeMg());
        return medicineRepository.save(medicine);
    }

    public void deleteMedicine(Long id) {
        medicineRepository.deleteById(id);
    }

    // Note: The 'taken' field was removed. History is now tracked via MedicineTaken entity.
}
