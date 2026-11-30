const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { getPYQs, createPYQ, deletePYQ, updatePYQ, extractPDFQuestions, bulkCreatePYQ } = require('../controllers/pyqController');
const { verifyFirebaseToken, requireAdmin } = require('../middleware/auth');

// Storage config for PYQ file uploads
const pyqUploadsDir = path.join(__dirname, '../../uploads/pyq');
if (!fs.existsSync(pyqUploadsDir)) {
  fs.mkdirSync(pyqUploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, pyqUploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const safeBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${Date.now()}_${safeBase}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 30 * 1024 * 1024 }, // 30MB limit
  fileFilter: (req, file, cb) => {
    const allowed = /\.(pdf|doc|docx|png|jpg|jpeg|webp|txt)$/i;
    if (!file.originalname.match(allowed)) {
      return cb(new Error('Only PDF, Word (.doc, .docx), and Image (.png, .jpg, .webp) files are supported.'));
    }
    cb(null, true);
  }
});

router.get('/', verifyFirebaseToken, getPYQs);
router.post('/extract-pdf', verifyFirebaseToken, requireAdmin, upload.single('file'), extractPDFQuestions);
router.post('/bulk-save', verifyFirebaseToken, requireAdmin, bulkCreatePYQ);
router.post('/', verifyFirebaseToken, requireAdmin, upload.single('file'), createPYQ);
router.delete('/:id', verifyFirebaseToken, requireAdmin, deletePYQ);
router.put('/:id', verifyFirebaseToken, requireAdmin, upload.single('file'), updatePYQ);

module.exports = router;
