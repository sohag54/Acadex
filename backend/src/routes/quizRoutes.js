const express = require('express');
const router = express.Router();
const { submitQuiz, getQuizHistory, generateMockTest } = require('../controllers/quizController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.post('/generate-mock', verifyFirebaseToken, generateMockTest);
router.post('/submit', verifyFirebaseToken, submitQuiz);
router.get('/history', verifyFirebaseToken, getQuizHistory);

module.exports = router;
