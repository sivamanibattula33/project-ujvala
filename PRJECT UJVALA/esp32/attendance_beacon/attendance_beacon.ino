#include <BLEDevice.h>
#include <BLEUtils.h>
#include <BLEBeacon.h>
#include <BLEAdvertising.h>

// ------------------------------------------------------------
// ESP32 iBeacon config - Optimized for better detection
// ------------------------------------------------------------
static const char*    BEACON_UUID     = "12345678-1234-1234-1234-1234567890ab";
static const uint16_t BEACON_MAJOR    = 100;
static const uint16_t BEACON_MINOR    = 1;
static const int8_t   TX_POWER        = -20;  // Increased from -59 to -20 for better range
static const uint16_t MANUFACTURER_ID = 0x004C; // Apple

// ------------------------------------------------------------
// Start iBeacon using BLEBeacon class (Recommended)
// ------------------------------------------------------------
void startIBeacon() {
  BLEBeacon beacon;

  beacon.setManufacturerId(MANUFACTURER_ID);
  beacon.setProximityUUID(BLEUUID(BEACON_UUID));
  beacon.setMajor(BEACON_MAJOR);
  beacon.setMinor(BEACON_MINOR);
  beacon.setSignalPower(TX_POWER);

  BLEAdvertisementData advData;
  advData.setFlags(0x06);                    // LE General Discoverable + BR/EDR not supported
  advData.setManufacturerData(beacon.getData());

  BLEAdvertisementData scanResponseData;
  scanResponseData.setName("ESP32-Attendance-Beacon");

  BLEAdvertising* pAdvertising = BLEDevice::getAdvertising();

  pAdvertising->setAdvertisementData(advData);
  pAdvertising->setScanResponseData(scanResponseData);

  pAdvertising->setMinPreferred(0x06);
  pAdvertising->setMaxPreferred(0x12);
  
  // Set faster advertising interval for better detection
  pAdvertising->setMinInterval(100);  // 100ms minimum interval
  pAdvertising->setMaxInterval(200);  // 200ms maximum interval

  BLEDevice::startAdvertising();
}

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("\n=================================");
  Serial.println("   ESP32 Attendance iBeacon");
  Serial.println("   (Optimized for fast detection)");
  Serial.println("=================================");
  Serial.print("UUID   : "); Serial.println(BEACON_UUID);
  Serial.print("Major  : "); Serial.println(BEACON_MAJOR);
  Serial.print("Minor  : "); Serial.println(BEACON_MINOR);
  Serial.print("TxPower: "); Serial.println(TX_POWER);
  Serial.println("Advert Interval: 100-200ms");
  Serial.println("---------------------------------");

  // Initialize BLE
  BLEDevice::init("ESP32-Attendance-Beacon");

  startIBeacon();

  Serial.println("iBeacon advertising started successfully ✓");
  Serial.println("You can now scan with nRF Connect or your app.");
}

void loop() {
  delay(2000);   // Small delay to prevent watchdog issues
}