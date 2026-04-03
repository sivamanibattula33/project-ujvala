@echo off
title UJVALA Pro Hackathon Launcher

echo ===================================================
echo            UJVALA PRO LAUNCHER
echo ===================================================

rem kill duplicates on ports first (3000 backend, 5173 student, 3001 teacher)
echo Checking existing processes on ports 3000, 5173, 3001...
for %%P in (3000 5173 3001) do (
    for /f "tokens=5" %%I in ('netstat -a -n -o ^| findstr /R /C:":%%P" ^| findstr LISTENING') do (
        echo Terminating existing PID %%I listening on port %%P
        taskkill /F /PID %%I >nul 2>&1
    )
)

rem 1) Backend
echo [1/4] Launching Backend API...
start "Backend 3000" cmd /k "cd /d "d:\personal project files\PRJECT UJVALA\backend" && npm install && node --version && npm start"

rem 2) Student
echo [2/4] Launching Student (Vite)...
start "Student App" cmd /k "cd /d "d:\personal project files\PRJECT UJVALA\app" && npm install && npm run dev"

rem 3) Teacher/HOD
echo [3/4] Launching Teacher/HOD (Next.js, Turbopack disabled)...
start "Teacher HOD" cmd /k "cd /d "d:\personal project files\UJVALA Teacher\teacher-dashbaord" && npm install && set NEXT_DISABLE_TURBOPACK=1 && npm run dev"

rem 4) ngrok
echo [4/4] Launching ngrok tunnel (backend 3000)...
start "ngrok" cmd /k "ngrok http 3000"

echo.
echo ===================================================
echo All services launched (check each window for status)
echo Backend: http://localhost:3000
echo Student: http://localhost:5173
echo Teacher/HOD: http://localhost:3001
echo ===================================================
pause >nul
