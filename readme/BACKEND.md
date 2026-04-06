# Backend Details: Medicine Reminder API

The backend is built using **Spring Boot 3.4.1** and provides a RESTful API for tracking medications and schedules.

## Tech Stack
- **Framework**: Spring Boot
- **Persistence**: Spring Data JPA with Hibernate
- **Database**: MySQL (health_tracker)
- **CORS**: Globally enabled for full frontend-to-backend communication.

## Core Features
1. **Dynamic Tracking Logic**:
   - Meds are tracked as **TAKEN**, **MISSED**, or **PENDING**.
   - "Missed" status is automatically calculated based on the current time (e.g., if "After Breakfast" is not taken by 11:00 AM).
2. **Dashboard Summary Endpoints**:
   - `/api/reminders/day-status`: Returns a per-medicine status for a specific date (Taken/Missed/Pending).
   - `/api/reminders/tracking-summary`: Returns global "Taken" and "Missed" counts for the dashboard.
3. **Zero-Authentication Architecture**:
   - High-speed access to medication management without a login barrier.

## Database Schema Highlights
- **Medicines**: Stores name, type (Tablet, Capsule, Tonic, Injection), and cause.
- **Reminders**: Stores the schedule (After Breakfast/Lunch/Dinner), frequency, and duration (e.g., 1 Week, 3 Months).
- **MedicineTaken**: Records every time a dose is taken with a high-resolution timestamp.
