const QuizAttempt = require('../models/QuizAttempt');
const PYQ = require('../models/PYQ');
const Topic = require('../models/Topic');
const Question = require('../models/Question');
const { generateQuestions } = require('../services/aiService');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const submitQuiz = async (req, res) => {
  try {
    const userId = req.user ? (req.user.firebaseUid || req.user._id?.toString()) : 'demo-user-student';
    const { courseCode, title, type, score, totalQuestions, correctCount, incorrectCount, timeSpentSeconds, topicPerformance } = req.body;

    const weakTopics = [];
    if (Array.isArray(topicPerformance)) {
      topicPerformance.forEach(tp => {
        if (tp.total > 0 && (tp.correct / tp.total) < 0.6) {
          weakTopics.push(tp.topicTitle);
        }
      });
    }

    const attemptData = {
      userId,
      courseCode: courseCode || 'CSE-301',
      title: title || 'Practice Quiz',
      type: type || 'practice',
      score: score || Math.round((correctCount / totalQuestions) * 100),
      totalQuestions: totalQuestions || 10,
      correctCount: correctCount || 7,
      incorrectCount: incorrectCount || 3,
      timeSpentSeconds: timeSpentSeconds || 320,
      topicPerformance: topicPerformance || [],
      weakTopicsIdentified: weakTopics,
      createdAt: new Date()
    };

    let saved = null;
    if (getIsConnected()) {
      saved = await QuizAttempt.create(attemptData);
    } else {
      saved = { _id: `quiz-attempt-${Date.now()}`, ...attemptData };
      inMemoryStore.quizAttempts.push(saved);
    }

    return res.status(201).json({
      message: 'Quiz attempt saved successfully.',
      attempt: saved,
      weakTopicsIdentified: weakTopics
    });
  } catch (err) {
    console.error('Submit Quiz Error:', err);
    return res.status(500).json({ message: 'Error submitting quiz attempt.' });
  }
};

const getQuizHistory = async (req, res) => {
  try {
    const userId = req.user ? (req.user.firebaseUid || req.user._id?.toString()) : 'demo-user-student';

    let list = [];
    if (getIsConnected()) {
      list = await QuizAttempt.find({ userId }).sort({ createdAt: -1 }).lean();
    } else {
      list = inMemoryStore.quizAttempts.filter(q => q.userId === userId);
    }

    return res.json({ attempts: list });
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching quiz attempts history.' });
  }
};

const generateMockTest = async (req, res) => {
  try {
    const { courseCode = 'CSE-301', examType = 'mid', totalCount = 10 } = req.body;
    const targetTotal = parseInt(totalCount) || 10;
    const pyqTarget = Math.floor(targetTotal / 2); // 50%
    const aiTarget = targetTotal - pyqTarget;     // 50%

    // 1. Fetch Previous Year Questions (PYQs)
    let availablePYQs = [];
    if (getIsConnected()) {
      availablePYQs = await PYQ.find({
        courseCode: courseCode.toUpperCase(),
        ...(examType && { examType })
      }).lean();
    } else {
      availablePYQs = inMemoryStore.pyqs.filter(p =>
        p.courseCode === courseCode.toUpperCase() && (!examType || p.examType === examType)
      );
    }

    if (availablePYQs.length < pyqTarget) {
      let poolQuestions = [];
      if (getIsConnected()) {
        poolQuestions = await Question.find({
          courseCode: courseCode.toUpperCase(),
          status: 'approved'
        }).lean();
      } else {
        poolQuestions = inMemoryStore.questions.filter(q =>
          q.courseCode === courseCode.toUpperCase() && q.status === 'approved'
        );
      }
      availablePYQs = [...availablePYQs, ...poolQuestions];
    }

    const shuffledPYQs = [...availablePYQs].sort(() => 0.5 - Math.random()).slice(0, pyqTarget);

    const formattedPYQQuestions = shuffledPYQs.map((p, idx) => ({
      id: `pyq-${p._id || idx}`,
      source: 'Previous Exam Paper (PYQ)',
      sourceBadge: 'Past Year Question',
      type: p.options && p.options.length ? 'mcq' : 'short',
      questionText: p.questionText,
      marks: p.marks || 10,
      topic: p.keyConcept || 'Past University Exam Concept',
      options: p.options || [],
      correctAnswer: p.correctAnswer || '',
      modelAnswer: p.solution || 'Model answer available after submission.'
    }));

    // 2. Fetch Syllabus Topics to generate 50% AI Questions
    let topics = [];
    if (getIsConnected()) {
      topics = await Topic.find({
        courseCode: courseCode.toUpperCase(),
        ...(examType && { examType })
      }).lean();
    } else {
      topics = inMemoryStore.topics.filter(t =>
        t.courseCode === courseCode.toUpperCase() && (!examType || t.examType === examType)
      );
    }

    const aiTopicTitle = topics.length > 0
      ? topics[Math.floor(Math.random() * topics.length)].title
      : 'Comprehensive Syllabus Concepts';

    const rawAIQuestions = await generateQuestions({
      courseCode: courseCode.toUpperCase(),
      examType,
      topicTitle: aiTopicTitle,
      questionType: 'mcq',
      difficulty: 'medium',
      count: aiTarget
    });

    const formattedAIQuestions = rawAIQuestions.map((q, idx) => ({
      id: q.id || `ai-${idx}`,
      source: 'Acadex AI Conceptual Generator',
      sourceBadge: 'AI Generated',
      type: 'mcq',
      questionText: q.questionText,
      marks: 10,
      topic: q.topicTitle || 'Syllabus Topic',
      options: q.options,
      correctAnswer: q.correctAnswer,
      modelAnswer: q.explanation || 'Step-by-step conceptual deduction.'
    }));

    // Combine both sets (50% PYQ + 50% AI)
    const combinedQuestions = [];
    const maxLen = Math.max(formattedPYQQuestions.length, formattedAIQuestions.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < formattedPYQQuestions.length) combinedQuestions.push(formattedPYQQuestions[i]);
      if (i < formattedAIQuestions.length) combinedQuestions.push(formattedAIQuestions[i]);
    }

    const durationMinutes = examType === 'final' ? 60 : 45;
    const totalMarks = combinedQuestions.reduce((sum, q) => sum + (q.marks || 10), 0);

    return res.json({
      title: `${courseCode} ${examType === 'final' ? 'Final' : 'Midterm'} Dynamic Mock Exam`,
      courseCode: courseCode.toUpperCase(),
      examType,
      durationMinutes,
      totalMarks,
      totalQuestions: combinedQuestions.length,
      breakdown: {
        pyqCount: formattedPYQQuestions.length,
        aiCount: formattedAIQuestions.length,
        strategy: '50% Previous Questions (PYQ) + 50% AI Conceptual Questions'
      },
      questions: combinedQuestions
    });
  } catch (err) {
    console.error('Generate Mock Test Error:', err);
    return res.status(500).json({ message: 'Failed to generate dynamic mock exam.', error: err.message });
  }
};

module.exports = {
  submitQuiz,
  getQuizHistory,
  generateMockTest
};
