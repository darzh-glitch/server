const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Skill = require('../models/Skill');
const auth = require('../middleware/auth');
const fs = require('fs');

// ensure uploads dir
const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Trainer uploads a skill file
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    const { title, domain } = req.body;
    if (!title || !domain || !req.file) return res.status(400).json({ message: 'Missing fields' });

    // Only trainers can upload
    if (req.user.role !== 'trainer') return res.status(403).json({ message: 'Only trainers can upload' });

    const skill = new Skill({
      title,
      domain,
      uploader: req.user.id,
      filePath: `/uploads/${req.file.filename}`,
      fileName: req.file.originalname,
      contentType: req.file.mimetype,
    });
    await skill.save();
    res.status(201).json({ message: 'Uploaded', skill });
  } catch (err) {
    console.error('Upload error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// List skills (optional domain filter)
router.get('/', async (req, res) => {
  try {
    const domain = req.query.domain;
    const filter = domain ? { domain } : {};
    const skills = await Skill.find(filter).populate('uploader', 'username');
    res.json({ skills });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// List skills uploaded by the authenticated user (trainer)
router.get('/mine', auth, async (req, res) => {
  try {
    const skills = await Skill.find({ uploader: req.user.id }).populate('uploader', 'username');
    res.json({ skills });
  } catch (err) {
    console.error('Mine error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get skill detail (and mark view for authenticated learners)
router.get('/:id', auth, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id).populate('uploader', 'username');
    if (!skill) return res.status(404).json({ message: 'Not found' });

    // If learner views it, record view
    if (req.user.role === 'learner') {
      // ensure not duplicate same learner view entry
      const already = skill.views.find(v => v.learner && v.learner.toString() === req.user.id);
      if (!already) skill.views.push({ learner: req.user.id });
      await skill.save();
    }

    res.json({ skill });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get who viewed a skill (trainer only)
router.get('/:id/views', auth, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id).populate('views.learner', 'username');
    if (!skill) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'trainer' || skill.uploader.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json({ views: skill.views });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
