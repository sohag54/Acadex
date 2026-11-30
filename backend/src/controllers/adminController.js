const User = require('../models/User');
const Course = require('../models/Course');
const Topic = require('../models/Topic');
const Question = require('../models/Question');
const PYQ = require('../models/PYQ');
const Resource = require('../models/Resource');
const MockTest = require('../models/MockTest');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const getAdminStats = async (req, res) => {
  try {
    let studentCount = 0, courseCount = 0, questionCount = 0, pyqCount = 0, resourceCount = 0, pendingAiReview = 0;

    if (getIsConnected()) {
      studentCount = await User.countDocuments({ role: 'student' });
      courseCount = await Course.countDocuments();
      questionCount = await Question.countDocuments();
      pyqCount = await PYQ.countDocuments();
      resourceCount = await Resource.countDocuments();
      pendingAiReview = await Question.countDocuments({ status: 'pending' });
    } else {
      studentCount = inMemoryStore.users.filter(u => u.role === 'student').length;
      courseCount = inMemoryStore.courses.length;
      questionCount = inMemoryStore.questions.length;
      pyqCount = inMemoryStore.pyqs.length;
      resourceCount = inMemoryStore.resources.length;
      pendingAiReview = inMemoryStore.questions.filter(q => q.status === 'pending').length;
    }

    return res.json({
      totalStudents: studentCount,
      totalCourses: courseCount,
      totalQuestions: questionCount,
      totalPYQs: pyqCount,
      totalResources: resourceCount,
      pendingAiReviews: pendingAiReview,
      systemHealth: 'Optimal'
    });
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving admin metrics.' });
  }
};

// --- Students Management ---
const getStudentsList = async (req, res) => {
  try {
    let users = [];
    if (getIsConnected()) {
      users = await User.find().sort({ createdAt: -1 }).lean();
    } else {
      users = inMemoryStore.users;
    }
    return res.json({ students: users });
  } catch (err) {
    return res.status(500).json({ message: 'Error loading students list.' });
  }
};

// --- Courses Admin Management ---
const createCourseAdmin = async (req, res) => {
  try {
    const { code, name, credits, department, semester, instructor, description, midExamDate, finalExamDate } = req.body;
    const courseData = {
      code: code.toUpperCase(),
      name,
      credits: parseFloat(credits) || 3.0,
      department: department || 'CSE',
      semester: parseInt(semester) || 5,
      instructor: instructor || 'Faculty Advisor',
      description: description || '',
      midExamDate: midExamDate ? new Date(midExamDate) : null,
      finalExamDate: finalExamDate ? new Date(finalExamDate) : null
    };

    let created = null;
    if (getIsConnected()) {
      created = await Course.create(courseData);
    } else {
      created = { _id: `crs-${Date.now()}`, ...courseData };
      inMemoryStore.courses.push(created);
    }
    return res.status(201).json({ message: 'Course created successfully.', course: created });
  } catch (err) {
    return res.status(500).json({ message: 'Error creating course.' });
  }
};

const updateCourseAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { code, name, credits, department, semester, instructor, description, midExamDate, finalExamDate } = req.body;

    const updateFields = {
      ...(code && { code: code.toUpperCase() }),
      ...(name && { name }),
      ...(credits !== undefined && { credits: parseFloat(credits) }),
      ...(department && { department }),
      ...(semester !== undefined && { semester: parseInt(semester) }),
      ...(instructor && { instructor }),
      ...(description !== undefined && { description }),
      ...(midExamDate !== undefined && { midExamDate: midExamDate ? new Date(midExamDate) : null }),
      ...(finalExamDate !== undefined && { finalExamDate: finalExamDate ? new Date(finalExamDate) : null })
    };

    if (getIsConnected()) {
      let updated = await Course.findByIdAndUpdate(id, updateFields, { new: true });
      if (!updated) {
        updated = await Course.findOneAndUpdate({ code: id.toUpperCase() }, updateFields, { new: true });
      }
      if (!updated) return res.status(404).json({ message: 'Course not found.' });
      return res.json({ message: 'Course updated successfully.', course: updated });
    } else {
      const idx = inMemoryStore.courses.findIndex(c => (c._id && c._id === id) || (c.id && c.id === id) || (c.code && c.code.toUpperCase() === id.toUpperCase()));
      if (idx === -1) {
        return res.status(404).json({ message: 'Course not found.' });
      }
      inMemoryStore.courses[idx] = {
        ...inMemoryStore.courses[idx],
        ...updateFields
      };
      return res.json({ message: 'Course updated successfully.', course: inMemoryStore.courses[idx] });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Error updating course.', error: err.message });
  }
};

const deleteCourseAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    if (getIsConnected()) {
      const deleted = await Course.findByIdAndDelete(id);
      if (!deleted) {
        await Course.findOneAndDelete({ code: id.toUpperCase() });
      }
      return res.json({ message: 'Course deleted successfully.' });
    } else {
      const initialLen = inMemoryStore.courses.length;
      inMemoryStore.courses = inMemoryStore.courses.filter(c => c._id !== id && c.id !== id && c.code?.toUpperCase() !== id.toUpperCase());
      return res.json({ message: 'Course deleted successfully.' });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting course.' });
  }
};

// --- Topic / Syllabus Admin Management ---
const createTopicAdmin = async (req, res) => {
  try {
    const { courseCode, examType, moduleTitle, title, description, learningObjectives } = req.body;
    const topicData = {
      courseCode: courseCode.toUpperCase(),
      examType: examType || 'mid',
      moduleTitle: moduleTitle || 'Module 1',
      title,
      description: description || '',
      learningObjectives: learningObjectives || [],
      completedByUsers: []
    };

    let created = null;
    if (getIsConnected()) {
      created = await Topic.create(topicData);
    } else {
      created = { _id: `top-${Date.now()}`, ...topicData };
      inMemoryStore.topics.push(created);
    }
    return res.status(201).json({ message: 'Syllabus topic created.', topic: created });
  } catch (err) {
    return res.status(500).json({ message: 'Error creating topic.' });
  }
};

// --- Questions Admin Management ---
const createQuestionAdmin = async (req, res) => {
  try {
    const { courseCode, examType, type, difficulty, questionText, options, correctAnswer, explanation, status } = req.body;
    const questionData = {
      courseCode: courseCode.toUpperCase(),
      examType: examType || 'mid',
      type: type || 'mcq',
      difficulty: difficulty || 'medium',
      questionText,
      options: options || [],
      correctAnswer: correctAnswer || '',
      explanation: explanation || '',
      status: status || 'approved',
      createdBy: 'admin'
    };

    let created = null;
    if (getIsConnected()) {
      created = await Question.create(questionData);
    } else {
      created = { _id: `q-${Date.now()}`, ...questionData };
      inMemoryStore.questions.push(created);
    }
    return res.status(201).json({ message: 'Question created.', question: created });
  } catch (err) {
    return res.status(500).json({ message: 'Error creating question.' });
  }
};

// --- AI Content Review Workflow ---
const updateQuestionStatusAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'approved', 'rejected', 'draft'

    if (getIsConnected()) {
      const q = await Question.findByIdAndUpdate(id, { status }, { new: true });
      return res.json({ message: `Question status updated to ${status}`, question: q });
    } else {
      const q = inMemoryStore.questions.find(item => item._id === id || item.id === id);
      if (q) {
        q.status = status;
        return res.json({ message: `Question status updated to ${status}`, question: q });
      }
    }
    return res.status(404).json({ message: 'Question not found.' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update question status.' });
  }
};

module.exports = {
  getAdminStats,
  getStudentsList,
  createCourseAdmin,
  updateCourseAdmin,
  deleteCourseAdmin,
  createTopicAdmin,
  createQuestionAdmin,
  updateQuestionStatusAdmin
};
