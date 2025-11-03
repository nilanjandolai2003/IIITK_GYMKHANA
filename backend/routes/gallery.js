const express = require('express');
const router = express.Router();
const multer = require('multer');
const Gallery = require('../models/Gallery');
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

// @route   GET /api/gallery
// @desc    Get all gallery photos
// @access  Public
router.get('/', async (req, res) => {
  try {
    const photos = await Gallery.find().sort({ createdAt: -1 });
    res.json(photos);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/gallery
// @desc    Add new gallery photo
// @access  Private
router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    const photoData = {
      eventName: req.body.eventName
    };

    if (req.file) {
      photoData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const newPhoto = new Gallery(photoData);
    const photo = await newPhoto.save();
    res.json(photo);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/gallery/:id/photo
// @desc    Get gallery photo by ID
// @access  Public
router.get('/:id/photo', async (req, res) => {
  try {
    const photo = await Gallery.findById(req.params.id);
    
    if (!photo || !photo.photo || !photo.photo.data) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    res.set('Content-Type', photo.photo.contentType);
    res.send(photo.photo.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   DELETE /api/gallery/:id
// @desc    Delete gallery photo
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Photo deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;