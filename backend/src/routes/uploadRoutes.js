const express = require('express');
const upload = require('../middleware/uploadMiddleware');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'Please select an image file to upload.',
    });
  }

  const relativePath = `/uploads/${req.file.filename}`;
  return res.status(201).json({
    success: true,
    message: 'Image uploaded successfully.',
    data: {
      filename: req.file.filename,
      url: relativePath,
      size: req.file.size,
      mimetype: req.file.mimetype,
    },
  });
});

module.exports = router;
