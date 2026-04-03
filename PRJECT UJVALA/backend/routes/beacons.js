const express = require('express');
const { PrismaClient } = require('@prisma/client');
const router = express.Router();
const prisma = new PrismaClient();

// Get all beacons
router.get('/', async (req, res) => {
  try {
    const beacons = await prisma.beacon.findMany({
      include: {
        classroomBeacons: true
      }
    });
    res.json({ success: true, data: beacons });
  } catch (error) {
    console.error('Error fetching beacons:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch beacons' });
  }
});

// Get active beacons for current time and day
router.get('/active', async (req, res) => {
  try {
    const { section } = req.query;
    const now = new Date();
    const currentDay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][now.getDay()];
    const currentTime = now.toTimeString().slice(0, 5); // HH:mm format

    const activeBeacons = await prisma.classroomBeacon.findMany({
      where: {
        isActive: true,
        dayOfWeek: currentDay,
        section: section || 'A',
        startTime: { lte: currentTime },
        endTime: { gte: currentTime },
        beacon: { isActive: true }
      },
      include: {
        beacon: true
      }
    });

    res.json({ 
      success: true, 
      data: activeBeacons.map(cb => ({
        ...cb.beacon,
        classroomBeacon: {
          subject: cb.subject,
          room: cb.room,
          section: cb.section,
          startTime: cb.startTime,
          endTime: cb.endTime
        }
      }))
    });
  } catch (error) {
    console.error('Error fetching active beacons:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch active beacons' });
  }
});

// Create new beacon
router.post('/', async (req, res) => {
  try {
    const { uuid, name, major, minor, txPower } = req.body;
    
    const beacon = await prisma.beacon.create({
      data: {
        uuid: uuid.toLowerCase(),
        name,
        major: parseInt(major),
        minor: parseInt(minor),
        txPower: parseInt(txPower)
      }
    });

    res.json({ success: true, data: beacon });
  } catch (error) {
    console.error('Error creating beacon:', error);
    res.status(500).json({ success: false, message: 'Failed to create beacon' });
  }
});

// Update beacon
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, major, minor, txPower, isActive } = req.body;
    
    const beacon = await prisma.beacon.update({
      where: { id },
      data: {
        name,
        major: major ? parseInt(major) : undefined,
        minor: minor ? parseInt(minor) : undefined,
        txPower: txPower ? parseInt(txPower) : undefined,
        isActive: isActive !== undefined ? isActive : undefined
      }
    });

    res.json({ success: true, data: beacon });
  } catch (error) {
    console.error('Error updating beacon:', error);
    res.status(500).json({ success: false, message: 'Failed to update beacon' });
  }
});

// Create classroom beacon assignment
router.post('/classroom', async (req, res) => {
  try {
    const { beaconId, subject, room, section, startTime, endTime, dayOfWeek } = req.body;
    
    const classroomBeacon = await prisma.classroomBeacon.create({
      data: {
        beaconId,
        subject,
        room,
        section,
        startTime,
        endTime,
        dayOfWeek
      }
    });

    res.json({ success: true, data: classroomBeacon });
  } catch (error) {
    console.error('Error creating classroom beacon:', error);
    res.status(500).json({ success: false, message: 'Failed to create classroom beacon' });
  }
});

module.exports = router;
