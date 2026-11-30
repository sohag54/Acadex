const express = require('express');
const router = express.Router();
const { getStudentAnalytics, getLeaderboard } = require('../controllers/analyticsController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.get('/overview', verifyFirebaseToken, getStudentAnalytics);
router.get('/leaderboard', verifyFirebaseToken, getLeaderboard);

module.exports = router;
