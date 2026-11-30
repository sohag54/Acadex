const Topic = require('../models/Topic');
const Course = require('../models/Course');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const getSyllabusByExamType = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { examType } = req.query; // 'mid' or 'final'
    const userId = req.user ? (req.user.firebaseUid || req.user._id?.toString()) : 'demo-user-student';

    let topics = [];
    if (getIsConnected()) {
      let query = {};
      if (courseId.match(/^[0-9a-fA-F]{24}$/)) {
        query.courseId = courseId;
      } else {
        const course = await Course.findOne({ code: courseId.toUpperCase() });
        if (course) query.courseId = course._id;
        else query.courseCode = courseId.toUpperCase();
      }

      if (examType) query.examType = examType;

      topics = await Topic.find(query).sort({ order: 1 }).lean();
    } else {
      topics = inMemoryStore.topics.filter(t => {
        const matchCourse = t.courseCode === courseId.toUpperCase() || t.courseId?.toString() === courseId;
        if (!matchCourse) return false;
        if (examType && t.examType !== examType) return false;
        return true;
      });
    }

    // Group topics by moduleTitle
    const modulesMap = {};
    let completedCount = 0;

    topics.forEach(topic => {
      const isDone = (topic.completedByUsers || []).includes(userId);
      if (isDone) completedCount++;

      const moduleName = topic.moduleTitle || 'General Topics';
      if (!modulesMap[moduleName]) {
        modulesMap[moduleName] = {
          title: moduleName,
          topics: []
        };
      }
      modulesMap[moduleName].topics.push({
        ...topic,
        isCompleted: isDone
      });
    });

    const modules = Object.values(modulesMap);
    const totalTopics = topics.length;
    const progressPercentage = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

    return res.json({
      examType: examType || 'all',
      totalTopics,
      completedCount,
      progressPercentage,
      modules
    });
  } catch (err) {
    console.error('getSyllabus Error:', err);
    return res.status(500).json({ message: 'Failed to retrieve syllabus data.', error: err.message });
  }
};

const toggleTopicProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user ? (req.user.firebaseUid || req.user._id?.toString()) : 'demo-user-student';

    let topic = null;
    let isCompleted = false;

    if (getIsConnected()) {
      topic = await Topic.findById(id);
      if (!topic) {
        return res.status(404).json({ message: 'Topic not found.' });
      }

      const userIndex = (topic.completedByUsers || []).indexOf(userId);
      if (userIndex > -1) {
        topic.completedByUsers.splice(userIndex, 1);
        isCompleted = false;
      } else {
        if (!topic.completedByUsers) topic.completedByUsers = [];
        topic.completedByUsers.push(userId);
        isCompleted = true;
      }
      await topic.save();
    } else {
      topic = inMemoryStore.topics.find(t => t._id === id || t.id === id);
      if (!topic) {
        return res.status(404).json({ message: 'Topic not found.' });
      }
      if (!topic.completedByUsers) topic.completedByUsers = [];
      const userIndex = topic.completedByUsers.indexOf(userId);
      if (userIndex > -1) {
        topic.completedByUsers.splice(userIndex, 1);
        isCompleted = false;
      } else {
        topic.completedByUsers.push(userId);
        isCompleted = true;
      }
    }

    return res.json({
      message: `Topic mark status updated.`,
      topicId: id,
      isCompleted,
      examType: topic.examType
    });
  } catch (err) {
    return res.status(500).json({ message: 'Error toggling topic progress.' });
  }
};

module.exports = {
  getSyllabusByExamType,
  toggleTopicProgress
};
