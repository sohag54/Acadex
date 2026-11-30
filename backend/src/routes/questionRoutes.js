const express = require('express');
const router = express.Router();
const { getQuestions, handleGenerateQuestions } = require('../controllers/questionController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.get('/', verifyFirebaseToken, getQuestions);
router.post('/generate', verifyFirebaseToken, handleGenerateQuestions);

module.exports = router;
