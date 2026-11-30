const Question = require('../models/Question');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');
const { generateQuestions } = require('../services/aiService');

const getQuestions = async (req, res) => {
  try {
    const { courseCode, examType, type, difficulty, limit = 10 } = req.query;

    let list = [];
    if (getIsConnected()) {
      const query = { status: 'approved' };
      if (courseCode) query.courseCode = courseCode.toUpperCase();
      if (examType) query.examType = examType;
      if (type) query.type = type;
      if (difficulty) query.difficulty = difficulty;

      list = await Question.find(query).limit(parseInt(limit)).lean();
    } else {
      list = inMemoryStore.questions.filter(q => {
        if (q.status && q.status !== 'approved') return false;
        if (courseCode && q.courseCode !== courseCode.toUpperCase()) return false;
        if (examType && q.examType !== examType) return false;
        if (type && q.type !== type) return false;
        if (difficulty && q.difficulty !== difficulty) return false;
        return true;
      }).slice(0, parseInt(limit));
    }

    return res.json({ questions: list });
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving practice questions.' });
  }
};

const handleGenerateQuestions = async (req, res) => {
  try {
    const { courseCode, examType, topicTitle, questionType, difficulty, count } = req.body;

    if (!courseCode) {
      return res.status(400).json({ message: 'Course Code is required.' });
    }

    const generated = await generateQuestions({
      courseCode: courseCode.toUpperCase(),
      examType: examType || 'mid',
      topicTitle,
      questionType: questionType || 'mcq',
      difficulty: difficulty || 'medium',
      count: parseInt(count) || 3
    });

    return res.json({
      message: `Generated ${generated.length} custom practice questions.`,
      questions: generated
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to generate AI questions.' });
  }
};

module.exports = {
  getQuestions,
  handleGenerateQuestions
};
