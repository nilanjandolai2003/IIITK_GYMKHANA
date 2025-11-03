const express = require('express');
const router = express.Router();
const multer = require('multer');
const Award = require('../models/Award');

// Configure multer to store files in memory as Buffer
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB limit
  },
  fileFilter: (req, file, cb) => {
    // Accept images only
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// GET all awards - CHANGED FROM /awards to /
router.get('/', async (req, res) => {
  try {
    const awards = await Award.find().sort({ date: -1 });
    res.json(awards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new award with photo - CHANGED FROM /awards to /
router.post('/', upload.single('photo'), async (req, res) => {
  try {
   
    
    const awardData = {
      eventName: req.body.eventName,
      winnerName: req.body.winnerName,
      firstRunnerUp: req.body.firstRunnerUp || '',
      secondRunnerUp: req.body.secondRunnerUp || '',
      date: req.body.date
    };

    // If photo was uploaded, add it to the award data
    if (req.file) {
      awardData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const award = new Award(awardData);
    const newAward = await award.save();
    res.status(201).json(newAward);
  } catch (err) {
    console.error('Error creating award:', err); // Debug log
    res.status(400).json({ message: err.message });
  }
});

// GET award photo by ID - CHANGED FROM /awards/:id to /:id
router.get('/:id/photo', async (req, res) => {
  try {
    const award = await Award.findById(req.params.id);
    
    if (!award || !award.photo || !award.photo.data) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    res.set('Content-Type', award.photo.contentType);
    res.send(award.photo.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE award - CHANGED FROM /awards/:id to /:id
router.delete('/:id', async (req, res) => {
  try {
    await Award.findByIdAndDelete(req.params.id);
    res.json({ message: 'Award deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE award - CHANGED FROM /awards/:id to /:id
router.put('/:id', upload.single('photo'), async (req, res) => {
  try {
    const updateData = {
      eventName: req.body.eventName,
      winnerName: req.body.winnerName,
      firstRunnerUp: req.body.firstRunnerUp,
      secondRunnerUp: req.body.secondRunnerUp,
      date: req.body.date
    };

    // If new photo was uploaded, update it
    if (req.file) {
      updateData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const award = await Award.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!award) {
      return res.status(404).json({ message: 'Award not found' });
    }

    res.json(award);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;