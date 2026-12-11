const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// 1. Get all road incidents
router.get('/', async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Report a new road incident
router.post('/', async (req, res) => {
  try {
    const newIncident = new Incident(req.body);
    const saved = await newIncident.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 3. Mark an incident as Resolved
router.patch('/:id/resolve', async (req, res) => {
  try {
    const updated = await Incident.findByIdAndUpdate(
      req.params.id,
      { status: 'Resolved' },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;