import express from 'express';
import auth from '../middleware/auth.js';
import Alert from '../models/Alert.js';
import User from '../models/User.js';

const router = express.Router();

// Create SOS Alert
router.post('/sos', auth, async (req, res) => {
  const { coordinates, address } = req.body;
  try {
    const alert = new Alert({
      user: req.userId,
      location: { type: 'Point', coordinates: [coordinates.lng, coordinates.lat], address }
    });

    await alert.save();

    const populatedAlert = await Alert.findById(alert._id).populate('user', 'name phone');

    // Send real-time update to admin dashboard
    req.app.get('io').to('admin-room').emit('new-alert', populatedAlert);

    // TODO: Notify trusted contacts
    console.log('Notifying trusted contacts for alert:', alert._id);

    res.status(201).json(populatedAlert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all alerts
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    let query = {};
    if (user.role === 'user') query = { user: req.userId };

    const alerts = await Alert.find(query).populate('user', 'name phone').sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update alert status
router.patch('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;
    const alert = await Alert.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate('user', 'name phone');

    req.app.get('io').to('admin-room').emit('alert-updated', alert);
    res.json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router; // ✅ Must be default export
