const express = require('express');
const router = express.Router();
const multer = require('multer');
const Club = require('../models/Club');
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

// @route   GET /api/clubs
// @desc    Get all clubs
// @access  Public
router.get('/', async (req, res) => {
  try {
    const clubs = await Club.find();
    res.json(clubs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/clubs
// @desc    Add new club
// @access  Private
router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    const clubData = {
      name: req.body.name,
      description: req.body.description
    };

    if (req.file) {
      clubData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const newClub = new Club(clubData);
    const club = await newClub.save();
    res.json(club);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/clubs/:id/photo
// @desc    Get club photo by ID
// @access  Public
router.get('/:id/photo', async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club || !club.photo || !club.photo.data) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    res.set('Content-Type', club.photo.contentType);
    res.send(club.photo.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   DELETE /api/clubs/:id
// @desc    Delete club
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    await Club.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Club deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/clubs/:id
// @desc    Update club
// @access  Private
router.put('/:id', auth, upload.single('photo'), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      description: req.body.description
    };

    if (req.file) {
      updateData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const club = await Club.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    res.json(club);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;