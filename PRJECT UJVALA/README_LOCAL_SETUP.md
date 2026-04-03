# Smart Attendance - Local Setup Guide

## Quick Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
# Create local PostgreSQL database named "smart_attendance"
# Copy .env.local to .env and update your PostgreSQL credentials
npm start
```

### 2. Frontend Setup
```bash
cd app
npm install
npm run dev
```

### 3. Mobile App Setup
```bash
cd app
npm install
npm run build
npm run cap:sync
npm run cap:run:android
```

## Database Setup
1. Install PostgreSQL locally
2. Create database: `smart_attendance`
3. Update `.env` with your PostgreSQL credentials:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/smart_attendance"
   ```

## ESP32 Beacon Setup
1. Open `esp32/attendance_beacon/attendance_beacon.ino` in Arduino IDE
2. Upload to ESP32
3. Power on ESP32 - it will start advertising as iBeacon

## Testing the Complete Flow

### Real Hardware Testing Only
1. Start backend server (port 3000)
2. Build and run mobile app on Android device:
   ```bash
   cd app
   npm run build
   npm run cap:sync
   npm run cap:run:android
   ```
3. Power on ESP32 beacon device
4. Enable Bluetooth and Location Services on Android device
5. Test real ESP32 beacon detection and attendance marking

**Note**: BLE functionality only works on mobile devices with real ESP32 hardware. Web browser will show "BLE Not Available" message.

## Key Fixes Applied
- ✅ Backend configured for local PostgreSQL
- ✅ Frontend API endpoints updated to localhost:3000
- ✅ Enhanced BLE permission handling for different Android versions
- ✅ Improved iBeacon detection with better error handling
- ✅ Removed crash-causing nuclear error alerts
- ✅ Enhanced debugging information for beacon scanning
- ✅ Removed mock mode - real hardware only
- ✅ Fixed BLE initialization errors on web platform

## Troubleshooting
- **Backend won't start**: Check PostgreSQL connection in `.env`
- **Mobile app can't detect beacon**: Ensure Bluetooth and Location are enabled
- **Permission errors**: Grant Bluetooth permissions in app settings
- **Slow loading**: Verify backend is running on localhost:3000
- **BLE errors in web browser**: Normal - BLE only works on mobile devices
- **BLE initialization failure**: Use mobile device with real ESP32 hardware
- **No beacon detection**: Check ESP32 is powered on and within range

## Expected Performance
- Fast API responses (local backend)
- Reliable ESP32 beacon detection
- No app crashes during normal operation
- Complete attendance marking functionality
