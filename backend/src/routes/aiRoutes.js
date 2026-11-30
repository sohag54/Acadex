const express = require('express');
const router = express.Router();
const { handleAIChat, handleEvaluateAnswer, getWeakTopicAnalysis, generateStudyPlan } = require('../controllers/aiController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.post('/chat', verifyFirebaseToken, handleAIChat);
router.post('/evaluate-answer', verifyFirebaseToken, handleEvaluateAnswer);
router.get('/weak-topics', verifyFirebaseToken, getWeakTopicAnalysis);
router.post('/study-plan', verifyFirebaseToken, generateStudyPlan);

module.exports = router;
