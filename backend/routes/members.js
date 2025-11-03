const express = require('express');
const router = express.Router();
const multer = require('multer');
const Member = require('../models/Member');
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

// @route   GET /api/members
// @desc    Get all members
// @access  Public
router.get('/', async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/members
// @desc    Add new member
// @access  Private
router.post('/', auth, upload.single('photo'), async (req, res) => {
  try {
    const memberData = {
      name: req.body.name,
      post: req.body.post,
      contact: req.body.contact
    };

    if (req.file) {
      memberData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const newMember = new Member(memberData);
    const member = await newMember.save();
    res.json(member);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/members/:id/photo
// @desc    Get member photo by ID
// @access  Public
router.get('/:id/photo', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    
    if (!member || !member.photo || !member.photo.data) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    res.set('Content-Type', member.photo.contentType);
    res.send(member.photo.data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   DELETE /api/members/:id
// @desc    Delete member
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    await Member.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Member deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/members/:id
// @desc    Update member
// @access  Private
router.put('/:id', auth, upload.single('photo'), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      post: req.body.post,
      contact: req.body.contact
    };

    if (req.file) {
      updateData.photo = {
        data: req.file.buffer,
        contentType: req.file.mimetype
      };
    }

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!member) {
      return res.status(404).json({ message: 'Member not found' });
    }

    res.json(member);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;