const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getStudentsList,
  createCourseAdmin,
  updateCourseAdmin,
  deleteCourseAdmin,
  createTopicAdmin,
  createQuestionAdmin,
  updateQuestionStatusAdmin
} = require('../controllers/adminController');
const { verifyFirebaseToken, requireAdmin } = require('../middleware/auth');

// All admin routes require valid token AND admin role!
router.use(verifyFirebaseToken);
router.use(requireAdmin);

router.get('/stats', getAdminStats);
router.get('/students', getStudentsList);
router.post('/courses', createCourseAdmin);
router.put('/courses/:id', updateCourseAdmin);
router.delete('/courses/:id', deleteCourseAdmin);
router.post('/topics', createTopicAdmin);
router.post('/questions', createQuestionAdmin);
router.patch('/questions/:id/status', updateQuestionStatusAdmin);

module.exports = router;
