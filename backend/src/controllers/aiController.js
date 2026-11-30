const { evaluateStudentAnswer, generateAIChatResponse } = require('../services/aiService');
const AnswerEvaluation = require('../models/AnswerEvaluation');
const StudyPlan = require('../models/StudyPlan');
const QuizAttempt = require('../models/QuizAttempt');
const Course = require('../models/Course');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const handleAIChat = async (req, res) => {
  try {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ message: 'Prompt parameter is required.' });
    }

    const replyText = await generateAIChatResponse(prompt, history);

    return res.json({
      reply: replyText,
      timestamp: new Date()
    });
  } catch (err) {
    return res.status(500).json({ message: 'AI chat processing failed.' });
  }
};

const handleEvaluateAnswer = async (req, res) => {
  try {
    const userId = req.user ? (req.user.firebaseUid || req.user._id?.toString()) : 'demo-user-student';
    const { courseCode, questionText, studentAnswer, modelAnswer } = req.body;

    if (!questionText || !studentAnswer) {
      return res.status(400).json({ message: 'Question text and student answer are required.' });
    }

    const evaluation = await evaluateStudentAnswer({ questionText, studentAnswer, modelAnswer });

    const evalRecord = {
      userId,
      courseCode: courseCode || 'CSE-301',
      questionText,
      studentAnswer,
      score: evaluation.score,
      maxScore: evaluation.maxScore,
      strengths: evaluation.strengths,
      weaknesses: evaluation.weaknesses,
      missingPoints: evaluation.missingPoints,
      improvementSuggestions: evaluation.improvementSuggestions,
      modelAnswer: evaluation.modelAnswer,
      createdAt: new Date()
    };

    if (getIsConnected()) {
      await AnswerEvaluation.create(evalRecord);
    } else {
      inMemoryStore.answerEvaluations.push({ _id: `eval-${Date.now()}`, ...evalRecord });
    }

    return res.json({
      message: 'Answer evaluated successfully.',
      evaluation: evalRecord
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to evaluate answer.' });
  }
};

const getWeakTopicAnalysis = async (req, res) => {
  try {
    const user = req.user;
    const userId = user ? (user.firebaseUid || user._id?.toString()) : 'demo-user-student';
    const isDemo = userId === 'demo-user-student' || userId === 'user-student-siam';

    let quizAttempts = [];
    if (getIsConnected()) {
      quizAttempts = await QuizAttempt.find({ userId }).lean();
    } else {
      quizAttempts = (inMemoryStore.quizAttempts || []).filter(q => q.userId === userId);
    }

    // If user has actual quiz attempts, compute real analytics
    if (quizAttempts.length > 0) {
      const topicStats = {};
      quizAttempts.forEach(qa => {
        const key = `${qa.courseCode || 'General'} - ${qa.topicTitle || 'Quiz Topic'}`;
        if (!topicStats[key]) {
          topicStats[key] = {
            courseCode: qa.courseCode || 'Course',
            topicTitle: qa.topicTitle || 'General Topic',
            totalQuestions: 0,
            correctCount: 0,
            attempts: 0
          };
        }
        topicStats[key].attempts += 1;
        topicStats[key].totalQuestions += (qa.totalQuestions || 5);
        topicStats[key].correctCount += (qa.score ? Math.round((qa.score / 100) * (qa.totalQuestions || 5)) : 0);
      });

      const analyzed = Object.values(topicStats).map(t => {
        const accuracy = t.totalQuestions > 0 ? Math.round((t.correctCount / t.totalQuestions) * 100) : 0;
        let status = 'Strong';
        let recommendation = 'Good understanding. Continue regular practice.';
        if (accuracy < 60) {
          status = 'Weak';
          recommendation = 'Focus on core concepts and attempt targeted practice quizzes.';
        } else if (accuracy < 75) {
          status = 'Average';
          recommendation = 'Review edge cases and reinforce weak problem areas.';
        }
        return {
          courseCode: t.courseCode,
          topicTitle: t.topicTitle,
          accuracy,
          attempts: t.attempts,
          status,
          recommendation
        };
      });

      return res.json({
        totalAnalyzedQuizzes: quizAttempts.length,
        weakTopics: analyzed
      });
    }

    // Only for the demo student button, show sample data for testing
    if (isDemo) {
      const weakTopicsData = [
        {
          topicTitle: 'Binary Search Tree & Deletion Edge Cases',
          courseCode: 'CSE-301',
          accuracy: 42,
          attempts: 7,
          status: 'Weak',
          recommendation: 'Review BST node deletion logic (case 3: node with two children) and solve 5 practice MCQs.',
        },
        {
          topicTitle: 'Graph Shortest Path (Dijkstra vs Bellman-Ford)',
          courseCode: 'CSE-301',
          accuracy: 55,
          attempts: 5,
          status: 'Weak',
          recommendation: 'Study negative edge weight limitations in Dijkstra algorithm.',
        }
      ];

      return res.json({
        totalAnalyzedQuizzes: 12,
        weakTopics: weakTopicsData
      });
    }

    // Real student who hasn't practiced yet: empty array
    return res.json({
      totalAnalyzedQuizzes: 0,
      weakTopics: []
    });
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving weak topic analysis.' });
  }
};

const generateStudyPlan = async (req, res) => {
  try {
    const user = req.user;
    const userId = user ? (user.firebaseUid || user._id?.toString()) : 'demo-user-student';
    const isDemo = userId === 'demo-user-student' || userId === 'user-student-siam';
    const { targetExamDate, dailyHours } = req.body;

    const department = user?.department || 'CSE';
    const semester = user?.semester || 5;

    // Fetch actual courses
    let courses = [];
    if (getIsConnected()) {
      courses = await Course.find({ department, semester }).lean();
      if (courses.length === 0) courses = await Course.find({ department }).lean();
    } else {
      courses = (inMemoryStore.courses || []).filter(c => c.department === department && (!semester || c.semester === semester));
      if (courses.length === 0) courses = (inMemoryStore.courses || []).filter(c => c.department === department);
    }

    let tasks = [];
    if (courses.length > 0) {
      tasks = courses.slice(0, 4).map((c, idx) => ({
        timeSlot: `${9 + idx}:00 – ${9 + idx}:45`,
        title: `Revise Mid Modules for ${c.code}`,
        courseCode: c.code,
        topicTitle: `${c.name} Core Concepts`,
        activityType: idx % 2 === 0 ? 'Review & Practice' : 'Solve PYQs',
        priority: idx === 0 ? 'High' : 'Medium',
        completed: false,
        estimatedMins: 45
      }));
    } else if (isDemo) {
      tasks = [
        {
          timeSlot: '09:00 – 09:40',
          title: 'Review Binary Tree & BST Deletion',
          courseCode: 'CSE-301',
          topicTitle: 'Binary Search Tree',
          activityType: 'Review',
          priority: 'High',
          completed: false,
          estimatedMins: 40
        },
        {
          timeSlot: '09:45 – 10:15',
          title: 'Practice 10 MCQs on Data Structures',
          courseCode: 'CSE-301',
          topicTitle: 'Trees & Graphs',
          activityType: 'Practice MCQs',
          priority: 'High',
          completed: true,
          estimatedMins: 30
        }
      ];
    }

    const planRecord = {
      userId,
      targetExamDate: targetExamDate || new Date(Date.now() + 7 * 86400000),
      dailyTimeAvailableHours: dailyHours || 3,
      tasks
    };

    if (getIsConnected()) {
      await StudyPlan.create(planRecord);
    } else {
      inMemoryStore.studyPlans.push({ _id: `plan-${Date.now()}`, ...planRecord });
    }

    return res.json({
      message: 'AI Study Plan generated successfully.',
      studyPlan: planRecord
    });
  } catch (err) {
    return res.status(500).json({ message: 'Error generating study plan.' });
  }
};

module.exports = {
  handleAIChat,
  handleEvaluateAnswer,
  getWeakTopicAnalysis,
  generateStudyPlan
};
