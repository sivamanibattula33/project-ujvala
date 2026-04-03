# UJVALA Hackathon Run Guide

## 1. One-click startup (recommended)
Use this main script:
- `d:\personal project files\START_ALL_UJVALA_FAST.bat`
- `d:\personal project files\START_ALL_UJVALA_PRO.bat` (added now for fully stable run)

Double-click it or run from PowerShell:
```powershell
cd "d:\personal project files"
START_ALL_UJVALA_PRO.bat
```

## 2. What it starts
1. Backend API (`d:\personal project files\PRJECT UJVALA\backend`)
2. Student Mobile App (Vite) (`d:\personal project files\PRJECT UJVALA\app`)
3. Teacher/HOD Dashboard (Next.js) (`d:\personal project files\UJVALA Teacher\teacher-dashbaord`)
4. ngrok tunnel for backend port 3000

## 3. Useful URLs
- Backend: `http://localhost:3000`
- Student app: `http://localhost:5173`
- Teacher/HOD: `http://localhost:3001`
- ngrok: shown in ngrok CMD window

## 4. Turbopack fallback (Next.js on 3001)
If `next dev` throws Turbopack errors, run script with disabled Turbopack:
```powershell
set NEXT_DISABLE_TURBOPACK=1
cd "d:\personal project files\UJVALA Teacher\teacher-dashbaord"
npm run dev
```

## 5. Manual server startup (backup)
### Backend
```powershell
cd "d:\personal project files\PRJECT UJVALA\backend"
npm install
npm start
```

### Student app (Vite)
```powershell
cd "d:\personal project files\PRJECT UJVALA\app"
npm install
npm run dev
```

### Teacher/HOD (Next)
```powershell
cd "d:\personal project files\UJVALA Teacher\teacher-dashbaord"
npm install
set NEXT_DISABLE_TURBOPACK=1
npm run dev
```

### ngrok
```powershell
ngrok http 3000
```

## 6. Health checks
`curl http://localhost:3000/health`, `curl http://localhost:5173`, `curl http://localhost:3001`

## 7. Realtime attendance + syllabus (recommended)
- backend should expose live attendance endpoint and a syllabus endpoint
- teacher writes syllabus → backend saves → student fetches
- HOD monitors both

## 8. Notes
- Keep package versions fixed.
- If dashboards fail, restart all scripts and clear `.next`, `node_modules`.
- Use `git stash` before changes during hackathon.
