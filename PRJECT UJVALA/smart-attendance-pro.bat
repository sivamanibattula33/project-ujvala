@echo off
setlocal EnableDelayedExpansion
title Smart Attendance Pro
chcp 65001 >nul

set "ROOT=%~dp0"
set "ROOT=%ROOT:~0,-1%"

echo.
echo  ========================================
echo    SMART ATTENDANCE PRO  (all-in-one)
echo  ========================================
echo.

REM ---------- 1) PostgreSQL ----------
echo  [1/6] Database: checking port 5432 ^(PostgreSQL^)...
powershell -NoProfile -Command "if ((Test-NetConnection -ComputerName 127.0.0.1 -Port 5432 -WarningAction SilentlyContinue).TcpTestSucceeded) { exit 0 } else { exit 1 }" >nul 2>&1
if errorlevel 1 (
    echo        WARNING: Nothing is listening on 5432.
    echo        Start PostgreSQL ^(Services: postgresql* ^) then run this again if login fails.
) else (
    echo        OK - port 5432 is open.
)
echo.

REM ---------- 2) Backend API ----------
echo  [2/6] Starting backend API on port 3000...
cd /d "%ROOT%\backend"
if errorlevel 1 (
    echo ERROR: Cannot open folder: %ROOT%\backend
    pause
    exit /b 1
)
if not exist "server.js" (
    echo ERROR: server.js not found in backend folder.
    pause
    exit /b 1
)

REM Avoid duplicate backend: if something already answers on 3000, skip starting another
powershell -NoProfile -Command "try { Invoke-WebRequest -Uri 'http://127.0.0.1:3000/' -UseBasicParsing -TimeoutSec 2 ^| Out-Null; exit 0 } catch { exit 1 }" >nul 2>&1
if not errorlevel 1 (
    echo        Backend already running on port 3000 - not starting a second copy.
    goto :ADB
)

start "Smart Campus API" cmd /k "cd /d ""%ROOT%\backend"" && node server.js"
echo        Waiting for API...
set /a _try=0
:_waitapi
powershell -NoProfile -Command "try { Invoke-WebRequest -Uri 'http://127.0.0.1:3000/' -UseBasicParsing -TimeoutSec 3 ^| Out-Null; exit 0 } catch { exit 1 }" >nul 2>&1
if not errorlevel 1 goto :ADB
set /a _try+=1
if !_try! GEQ 20 (
    echo ERROR: Backend did not start. Read the "Smart Campus API" window for errors.
    pause
    exit /b 1
)
timeout /t 1 /nobreak >nul
goto :_waitapi

:ADB
echo        OK - API: http://127.0.0.1:3000
echo.

REM ---------- 3) adb + URL for mobile ----------
echo  [3/6] Android: adb and API URL for the phone app...

set "ADB=%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe"
if not exist "%ADB%" if defined ANDROID_HOME set "ADB=%ANDROID_HOME%\platform-tools\adb.exe"

set "API_URL=http://127.0.0.1:3000"
set "USB_DEVICE=0"

if exist "%ADB%" (
    set "ADB_STATE="
    REM Prefer USB phone (-d) when emulator + phone both connected
    for /f "delims=" %%S in ('"%ADB%" -d get-state 2^>nul') do set "ADB_STATE=%%S"
    if not defined ADB_STATE for /f "delims=" %%S in ('"%ADB%" get-state 2^>nul') do set "ADB_STATE=%%S"
    if /i "!ADB_STATE!"=="device" (
        set "USB_DEVICE=1"
        "%ADB%" -d reverse tcp:3000 tcp:3000 2>nul
        if errorlevel 1 "%ADB%" reverse tcp:3000 tcp:3000 2>nul
        echo        USB device: OK - adb reverse tcp:3000 ^(phone uses 127.0.0.1 in the app^)
        set "API_URL=http://127.0.0.1:3000"
    ) else (
        echo        No USB device ^(or adb not authorized^) - using Wi-Fi PC address for the app.
        set "LAN="
        for /f "usebackq delims=" %%I in (`powershell -NoProfile -Command "$a = Get-NetIPAddress -AddressFamily IPv4 ^| Where-Object { $_.IPAddress -notlike '127.*' -and ($_.IPAddress -like '192.168.*' -or $_.IPAddress -like '10.*') }; if ($a) { $a[0].IPAddress } else { '127.0.0.1' }"`) do set "LAN=%%I"
        if not defined LAN set "LAN=127.0.0.1"
        set "API_URL=http://!LAN!:3000"
        echo        Wi-Fi API URL: !API_URL! ^(phone and PC must be on same Wi-Fi^)
    )
) else (
    echo        adb.exe not found - set Android SDK Platform-Tools or ANDROID_HOME.
    set "LAN="
    for /f "usebackq delims=" %%I in (`powershell -NoProfile -Command "$a = Get-NetIPAddress -AddressFamily IPv4 ^| Where-Object { $_.IPAddress -notlike '127.*' -and ($_.IPAddress -like '192.168.*' -or $_.IPAddress -like '10.*') }; if ($a) { $a[0].IPAddress } else { '127.0.0.1' }"`) do set "LAN=%%I"
    if not defined LAN set "LAN=127.0.0.1"
    set "API_URL=http://!LAN!:3000"
    echo        Using !API_URL! ^(install Platform-Tools for USB tunnel^)
)
echo.

REM ---------- 4) Write app\.env (UTF-8, no BOM) ----------
echo  [4/6] Writing app\.env - VITE_API_BASE_URL=!API_URL!
set "ENVFILE=%ROOT%\app\.env"
powershell -NoProfile -Command "$p='!ENVFILE!'; $u='!API_URL!'; $c='# Smart Attendance Pro - auto-generated' + [char]10 + 'VITE_API_BASE_URL=' + $u + [char]10; [System.IO.File]::WriteAllText($p, $c, [System.Text.UTF8Encoding]::new($false))"
echo.

REM ---------- 5) Java (Android Studio bundled JBR) ----------
echo  [5/6] Java for Gradle / Capacitor...
if exist "C:\Program Files\Android\Android Studio\jbr" set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
if exist "%ProgramFiles%\Android\Android Studio\jbr" set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"
if defined JAVA_HOME (
    set "PATH=%JAVA_HOME%\bin;%PATH%"
    echo        JAVA_HOME=%JAVA_HOME%
) else (
    echo        WARNING: Android Studio JBR not found. If build fails, install Android Studio.
)
echo.

REM ---------- 6) Build + sync + run ----------
echo  [6/6] Building web assets and syncing Android ^(first run may take 1-2 minutes^)...
cd /d "%ROOT%\app"
if errorlevel 1 (
    echo ERROR: Cannot open app folder.
    pause
    exit /b 1
)

call npm run build
if errorlevel 1 (
    echo BUILD FAILED.
    pause
    exit /b 1
)

call npx cap sync android
if errorlevel 1 (
    echo CAP SYNC FAILED.
    pause
    exit /b 1
)

if exist "%ADB%" (
    set "ADB_STATE2="
    for /f "delims=" %%S in ('"%ADB%" -d get-state 2^>nul') do set "ADB_STATE2=%%S"
    if not defined ADB_STATE2 for /f "delims=" %%S in ('"%ADB%" get-state 2^>nul') do set "ADB_STATE2=%%S"
    if /i "!ADB_STATE2!"=="device" (
        echo.
        echo  Launching on connected device...
        call npx cap run android
    ) else (
        echo.
        echo  No USB device: open Android Studio, open the "android" folder, click Run.
        echo  Or connect USB debugging and run this batch file again.
    )
) else (
    echo.
    echo  adb missing: install Platform-Tools, then run:  cd app ^& npx cap run android
)

echo.
echo  ========================================
echo    READY
echo    - Keep "Smart Campus API" window open.
echo    - API: http://127.0.0.1:3000
echo    - App API base: !API_URL!
echo  ========================================
echo.
pause
endlocal
