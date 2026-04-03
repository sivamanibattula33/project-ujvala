# Project Ujvala: Smart Campus Ecosystem
**Version 2.0** | **Comprehensive Documentation & Deployment Guide**

Project Ujvala is a multi-platform smart campus ecosystem designed to digitize attendance, academic tracking, leave requests, and administrative operations. 

It consists of three primary interfaces seamlessly connected to a central PostgreSQL database:
1. **Student Application** (Cross-platform Mobile App / PWA)
2. **Teacher Dashboard** (Web Panel)
3. **HOD "God Mode" Dashboard** (Premium Administrative Web Panel)

---

## Architecture Overview

> **Tech Stack**
> - **Database:** PostgreSQL (via Prisma ORM)
> - **Backend Server:** Node.js & Express.js (REST APIs)
> - **Student Frontend:** Vite + HTML/JS/TailwindCSS (Wrapped in Capacitor for Android/iOS)
> - **Teacher/HOD Frontend:** Next.js 14+ (App Router, TailwindCSS)
> - **Hardware:** ESP32 Bluetooth Low-Energy (BLE) Beacons

---

## 1. Backend Server & Database (`PRJECT UJVALA/backend`)

The brain of the system. It handles all business logic, authenticates users via JWT, and interfaces with the Postgres database.

### Core Database Models (`schema.prisma`)
- **Student**: Core profile, roll number, section, biometric/hardware tags.
- **Teacher**: Employee ID, Role (`TEACHER` or `HOD`), Subject allocations.
- **LeaveRequest**: Tracks OD (On-Duty) requests.
- **Timetable**: Master schedule mapping faculty and subjects to specific time slots.
- **HallOfFame & Gallery**: HOD-controlled models for campus achievements and events.

### How to Run
```bash
cd "PRJECT UJVALA/backend"
npm install
npm run dev      # or 'node server.js'
```
*The server typically runs on Port `3000`.*

---

## 2. Student Application (`PRJECT UJVALA/app`)

The student-facing mobile application. Built as a responsive Web App using TailwindCSS and bundled into an `.apk` using Ionic Capacitor. 

### Key Features
- **Smart Attendance**: Uses native Bluetooth (BLE) plugins to scan for ESP32 campus beacons. Attendance is logged securely if the MAC footprint matches.
- **Academic Score Tracker**: Live syncing of mid-terms, external grades, and assignment performance.
- **Leave Operations**: Students can submit OD (On Duty) requests which instantly appear in the HOD dashboard.
- **Digital Token & Career Tools**: Built-in pathways for placements and library lost/found tracking.

### Cloud Configuration (Hackathon Savior)
The app `VITE_API_BASE_URL` is configured in the `.env` file to easily switch between your local laptop Wi-Fi and the Ngrok Cloud.
1. Make sure your active Backend IP (or public Ngrok URL) is in the `.env` file.
2. *To build the APK*: `npm run cap:sync && npm run cap:build:android`.

---

## 3. Teacher Dashboard (`UJVALA Teacher/teacher-dashbaord`)

The desktop web application used by the faculty to manage day-to-day operations.

### Key Features
- **Classroom Metrics**: Live attendance tracking and student roster views.
- **Syllabus Progress**: Tracks what percentage of the assigned subject has been completed.
- **Quick Overviews**: Teachers can view assigned periods fetched directly from the Master Timetable.

### How to Run
```bash
cd "UJVALA Teacher/teacher-dashbaord"
npm install
npm run dev
```
*Runs on Port `3001`. Login with `TCH002` / `password123`.*

---

## 4. HOD "God Mode" Dashboard (Integrated in Teacher App)

> **Security Protocol:** The HOD interface is securely hidden inside the Teacher Dashboard. It strictly unlocks only when an administrative user (e.g., `HOD001`) logs in.

When an HOD logs in, the standard Teacher interface transforms into a premium, authoritative control center.

### Exclusive HOD Modules
- **Master Timetable (`/timetable`)**: HODs can visually configure the entire week's schedule. Changing a slot updates the database instantly, moving a Teacher's assignment globally.
- **OD Approvals (`/approvals`)**: Central nervous system for leave requests. HODs receive pending requests from the Student App and can seamlessly Approve/Deny them.
- **Gallery & Events (`/gallery-admin`)**: AI-tagging ready drag-and-drop zone to manage the public campus feeds.
- **Hall of Fame (`/hall-of-fame`)**: A directory feature allowing the HOD to promote specific `Student UUIDs` and permanently feature their achievements.
- **Branch Performance Heatmaps**: Live charts detailing syllabus completion rates per faculty member and subject complexity tracking.

---

## Universal Launch Protocol (Deployment)

For local testing or hacking, a master batch file `START_ALL_UJVALA.bat` has been provided in the root directory.

1. Double-click `START_ALL_UJVALA.bat`.
2. It will open three active terminal instances:
   - Terminal 1: Node.js Backend
   - Terminal 2: Student Web App (Vite)
   - Terminal 3: Teacher/HOD Dashboard (Next.js)

> **Pro Tip: Using Ngrok for Public Access**
> If you are presenting at a hackathon and want the mobile app to work globally over a cellular network:
> 1. Run the Backend (`node server.js`).
> 2. Run: `ngrok http --domain=your-static.ngrok-free.dev 3000`
> 3. Update the `.env` in the Student App to point to your new Ngrok URL before compiling the final `.apk`.
