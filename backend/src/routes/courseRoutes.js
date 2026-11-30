const express = require('express');
const router = express.Router();
const { getCourses, getCourseById } = require('../controllers/courseController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.get('/', verifyFirebaseToken, getCourses);
router.get('/:id', verifyFirebaseToken, getCourseById);

module.exports = router;
