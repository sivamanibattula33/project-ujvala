const prisma = require('./db');

async function seedBeacons() {
  try {
    console.log('🔧 Seeding beacon data...');

    // Check if ESP32 beacon already exists
    let esp32Beacon = await prisma.beacon.findUnique({
      where: { uuid: '12345678-1234-1234-1234-1234567890ab' }
    });

    if (!esp32Beacon) {
      // Create the ESP32 attendance beacon
      esp32Beacon = await prisma.beacon.create({
        data: {
          uuid: '12345678-1234-1234-1234-1234567890ab',
          name: 'ESP32 Attendance Beacon',
          major: 100,
          minor: 1,
          txPower: -20,
          isActive: true
        }
      });
      console.log('✅ ESP32 Beacon created:', esp32Beacon);
    } else {
      console.log('⏭️  ESP32 Beacon already exists:', esp32Beacon);
    }

    // Create an all-day classroom beacon assignment for testing
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const assignments = days.map(day => ({
      beaconId: esp32Beacon.id,
      subject: 'Mobile Tech Integration Labs',
      room: 'Lab Beta',
      section: 'A',
      startTime: '00:00',
      endTime: '23:59',
      dayOfWeek: day
    }));

    for (const assignment of assignments) {
      const existing = await prisma.classroomBeacon.findFirst({
        where: {
          beaconId: assignment.beaconId,
          dayOfWeek: assignment.dayOfWeek,
          startTime: assignment.startTime,
          section: assignment.section
        }
      });

      if (!existing) {
        await prisma.classroomBeacon.create({ data: assignment });
        console.log(`✅ Created assignment: ${assignment.subject} (${assignment.dayOfWeek})`);
      } else {
        console.log(`⏭️  Assignment already exists: ${assignment.subject} (${assignment.dayOfWeek})`);
      }
    }

    console.log('🎉 Beacon seeding completed successfully!');

  } catch (error) {
    console.error('❌ Error seeding beacons:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedBeacons()
