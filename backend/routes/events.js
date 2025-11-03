const express = require('express');
const router = express.Router();
const multer = require('multer');
const Event = require('../models/Event');
const auth = require('../middleware/auth');

// Configure multer
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// GET all events (with optional type filter)
router.get('/', async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type && type !== 'All' ? { type } : {};
    
    const events = await Event.find(filter).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// POST new event
router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    const eventData = {
      name: req.body.name,
      description: req.body.description,
      date: req.body.date,
      time: req.body.time,
      venue: req.body.venue,
      type: req.body.type || 'Others'
    };

    if (req.file) {
      eventData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const newEvent = new Event(eventData);
    const event = await newEvent.save();
    res.json(event);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// GET event photo by ID
router.get('/:id/photo', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event || !event.photo || !event.photo.data) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    res.set('Content-Type', event.photo.contentType);
    res.send(event.photo.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE event
router.delete('/:id', auth, async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Event deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// UPDATE event
router.put('/:id', auth, upload.single('photo'), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      description: req.body.description,
      date: req.body.date,
      time: req.body.time,
      venue: req.body.venue,
      type: req.body.type
    };

    if (req.file) {
      updateData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const event = await Event.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;