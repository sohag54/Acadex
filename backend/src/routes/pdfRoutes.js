const express = require('express');
const router = express.Router();
const { upload, uploadPDFDocument, getUserPDFDocuments, chatWithPDFDocument } = require('../controllers/pdfController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.post('/upload', verifyFirebaseToken, upload.single('file'), uploadPDFDocument);
router.get('/documents', verifyFirebaseToken, getUserPDFDocuments);
router.post('/chat', verifyFirebaseToken, chatWithPDFDocument);

module.exports = router;
