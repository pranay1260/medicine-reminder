# Medicine Reminder: Personalized Health Tracker

A premium, localized, and auth-free medicine tracking application designed for focus, simplicity, and clarity.

## Project Structure
- **/frontend**: React + Vite application with mobile-first custom CSS.
- **/backend**: Spring Boot application with JPA and MySQL integration.
- **/readme**: Detailed architectural and feature documentation.

## Features at a Glance
- **💊 Tracking Summaries**: Real-time Taken/Missed/Total counts on the home dashboard.
- **📅 Weekly Calendar Strip**: Quick-access dates to view medication history.
- **🧴 Diverse Med Types**: Supports **Tablet**, **Capsule**, **Injection**, and **Tonic**.
- **⏲️ Custom Schedules**: Daily tracking for **After Breakfast**, **After Lunch**, and **After Dinner**.
- **📊 Monthly Progress**: Detailed progress bars for each medication based on historical data.

## Getting Started
1. **Database**: Ensure MySQL is running with a database named `health_tracker`.
2. **Backend**: Navigate to `/backend` and run `./mvnw spring-boot:run`.
3. **Frontend**: Navigate to `/frontend` and run `npm run dev`.

For more details, see:
- [Frontend Documentation](./readme/FRONTEND.md)
- [Backend Documentation](./readme/BACKEND.md)
