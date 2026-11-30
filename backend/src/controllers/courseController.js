const Course = require('../models/Course');
const Topic = require('../models/Topic');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const getCourses = async (req, res) => {
  try {
    const semester = req.query.semester ? parseInt(req.query.semester) : null;
    const department = req.query.department || 'CSE';
    const userId = req.user ? (req.user.firebaseUid || req.user._id?.toString()) : null;

    let coursesList = [];
    if (getIsConnected()) {
      const query = { department };
      if (semester) query.semester = semester;
      coursesList = await Course.find(query).sort({ semester: 1, code: 1 }).lean();
    } else {
      coursesList = inMemoryStore.courses.filter(c => {
        if (department && c.department !== department) return false;
        if (semester && c.semester !== semester) return false;
        return true;
      });
    }

    // Enrich courses with Mid, Final & Overall progress calculation
    const enrichedCourses = await Promise.all(
      coursesList.map(async (course) => {
        let topics = [];
        if (getIsConnected()) {
          topics = await Topic.find({ courseId: course._id }).lean();
        } else {
          topics = inMemoryStore.topics.filter(t => t.courseCode === course.code || t.courseId?.toString() === course._id?.toString());
        }

        const midTopics = topics.filter(t => t.examType === 'mid');
        const finalTopics = topics.filter(t => t.examType === 'final');

        const isCompleted = (topic) => {
          if (!userId) return false;
          return (topic.completedByUsers || []).includes(userId);
        };

        const midCompleted = midTopics.filter(isCompleted).length;
        const finalCompleted = finalTopics.filter(isCompleted).length;

        const midProgress = midTopics.length > 0 ? Math.round((midCompleted / midTopics.length) * 100) : 0;
        const finalProgress = finalTopics.length > 0 ? Math.round((finalCompleted / finalTopics.length) * 100) : 0;
        const overallProgress = topics.length > 0 ? Math.round(((midCompleted + finalCompleted) / topics.length) * 100) : 0;

        return {
          ...course,
          midProgress,
          finalProgress,
          overallProgress,
          midTopicCount: midTopics.length,
          finalTopicCount: finalTopics.length,
          totalTopicCount: topics.length,
          completedTopicCount: midCompleted + finalCompleted,
        };
      })
    );

    return res.json({ courses: enrichedCourses });
  } catch (err) {
    console.error('getCourses Error:', err);
    return res.status(500).json({ message: 'Error loading course list.', error: err.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user ? (req.user.firebaseUid || req.user._id?.toString()) : null;

    let course = null;
    if (getIsConnected()) {
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        course = await Course.findById(id).lean();
      } else {
        course = await Course.findOne({ code: id.toUpperCase() }).lean();
      }
    } else {
      course = inMemoryStore.courses.find(c => c._id === id || c.code === id.toUpperCase());
    }

    if (!course) {
      return res.status(404).json({ message: 'Course not found.' });
    }

    let topics = [];
    if (getIsConnected()) {
      topics = await Topic.find({ courseId: course._id }).sort({ order: 1 }).lean();
    } else {
      topics = inMemoryStore.topics.filter(t => t.courseCode === course.code || t.courseId?.toString() === course._id?.toString());
    }

    const midTopics = topics.filter(t => t.examType === 'mid');
    const finalTopics = topics.filter(t => t.examType === 'final');

    const isCompleted = (topic) => (topic.completedByUsers || []).includes(userId);

    const midCompleted = midTopics.filter(isCompleted).length;
    const finalCompleted = finalTopics.filter(isCompleted).length;

    const midProgress = midTopics.length > 0 ? Math.round((midCompleted / midTopics.length) * 100) : 0;
    const finalProgress = finalTopics.length > 0 ? Math.round((finalCompleted / finalTopics.length) * 100) : 0;
    const overallProgress = topics.length > 0 ? Math.round(((midCompleted + finalCompleted) / topics.length) * 100) : 0;

    return res.json({
      course: {
        ...course,
        midProgress,
        finalProgress,
        overallProgress,
        midTopics,
        finalTopics,
        totalTopics: topics.length,
      }
    });
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving course details.' });
  }
};

module.exports = {
  getCourses,
  getCourseById
};
