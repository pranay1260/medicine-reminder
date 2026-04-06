# Frontend Details: Medicine Reminder Dashboard

The frontend is built with **React + Vite** and uses a premium, mobile-first design system with **Poppins** typography and soft, pastel gradients.

## Tech Stack
- **Framework**: React 18+ (Vite)
- **Styling**: Vanilla CSS (Custom tokens for gradients, spacing, and responsive layouts)
- **State Management**: React Hooks (useState, useEffect, useRef)
- **API Client**: Axios (configured with base URL and error interceptors)
- **Feedback**: React-Toastify for real-time status notifications.

## Key Features
1. **Weekly Calendar Strip**:
   - Allows users to select any day in the current week.
   - Updates the **"Day Status"** panel instantly to show "Taken", "Missed", or "Pending" medications for that day.
2. **Dashboard Summary (Tracking Summary)**:
   - High-fidelity cards showing **Taken**, **Missed**, and **Total** counts at a glance.
3. **Medicine Detail Page**:
   - Shows medication specifics (Type, Icons, Duration).
   - Real-time **Monthly Progress** bar based on actual historical data.
   - One-click **"Mark as Taken"** with immediate UI updates.
4. **Rich Styling & UX**:
   - Custom icons for different medication types (**Tonic: 🧴**, **Injection: 💉**, **Capsule: 🟡**, **Tablet: 💊**).
   - Color-coded tags for schedules (**After Breakfast**, **After Lunch**, **After Dinner**).

## Interaction Flow
- **Add**: Users choose name, type, and schedule.
- **Home**: View today's priorities and track performance.
- **Detail**: View history and manage individual medications.
