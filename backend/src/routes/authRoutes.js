const express = require('express');
const router = express.Router();
const { getProfile, registerUser, updateProfile } = require('../controllers/authController');
const { verifyFirebaseToken } = require('../middleware/auth');

router.get('/me', verifyFirebaseToken, getProfile);
router.post('/register', registerUser);
router.put('/profile', verifyFirebaseToken, updateProfile);

module.exports = router;
