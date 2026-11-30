const express = require('express');
const router = express.Router();
const { getSyllabusByExamType, toggleTopicProgress } = require('../controllers/syllabusController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.get('/:courseId', verifyFirebaseToken, getSyllabusByExamType);
router.patch('/topics/:id/progress', verifyFirebaseToken, toggleTopicProgress);

module.exports = router;
