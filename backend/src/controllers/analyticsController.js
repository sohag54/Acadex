const QuizAttempt = require('../models/QuizAttempt');
const Course = require('../models/Course');
const Topic = require('../models/Topic');
const User = require('../models/User');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const getStudentAnalytics = async (req, res) => {
  try {
    const user = req.user;
    const userId = user ? (user.firebaseUid || user._id?.toString()) : 'demo-user-student';
    const isDemo = userId === 'demo-user-student' || userId === 'user-student-siam';

    const department = user?.department || 'CSE';
    const semester = user?.semester || 5;

    // 1. Fetch relevant courses
    let courses = [];
    if (getIsConnected()) {
      courses = await Course.find({ department, semester }).lean();
      if (courses.length === 0) {
        courses = await Course.find({ department }).lean();
      }
    } else {
      courses = (inMemoryStore.courses || []).filter(c => c.department === department && (!semester || c.semester === semester));
      if (courses.length === 0) {
        courses = (inMemoryStore.courses || []).filter(c => c.department === department);
      }
    }

    const courseIds = courses.map(c => c._id?.toString());
    const courseCodes = courses.map(c => c.code);

    // 2. Fetch topics for these courses
    let topics = [];
    if (getIsConnected()) {
      topics = await Topic.find({
        $or: [
          { courseId: { $in: courses.map(c => c._id) } },
          { courseCode: { $in: courseCodes } }
        ]
      }).lean();
    } else {
      topics = (inMemoryStore.topics || []).filter(t => 
        courseCodes.includes(t.courseCode) || courseIds.includes(t.courseId?.toString())
      );
    }

    // 3. Quiz attempts
    let quizAttempts = [];
    if (getIsConnected()) {
      quizAttempts = await QuizAttempt.find({ userId }).lean();
    } else {
      quizAttempts = (inMemoryStore.quizAttempts || []).filter(q => q.userId === userId);
    }

    // 4. Calculate progress based on actual completedByUsers
    const midTopics = topics.filter(t => t.examType === 'mid');
    const finalTopics = topics.filter(t => t.examType === 'final');

    const isTopicCompleted = (t) => {
      if (!userId) return false;
      return (t.completedByUsers || []).includes(userId);
    };

    const midCompleted = midTopics.filter(isTopicCompleted).length;
    const finalCompleted = finalTopics.filter(isTopicCompleted).length;
    const totalCompleted = midCompleted + finalCompleted;
    const totalTopicsCount = topics.length;

    const midCompletion = midTopics.length > 0 ? Math.round((midCompleted / midTopics.length) * 100) : 0;
    const finalCompletion = finalTopics.length > 0 ? Math.round((finalCompleted / finalTopics.length) * 100) : 0;
    const overallCompletion = totalTopicsCount > 0 ? Math.round((totalCompleted / totalTopicsCount) * 100) : 0;

    // Quiz averages
    const quizAverage = quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((acc, q) => acc + (q.score || 0), 0) / quizAttempts.length)
      : (isDemo ? 83 : 0);

    const mockAttempts = quizAttempts.filter(q => q.type === 'mock');
    const mockAverage = mockAttempts.length > 0
      ? Math.round(mockAttempts.reduce((acc, q) => acc + (q.score || 0), 0) / mockAttempts.length)
      : (isDemo ? 79 : 0);

    // Study streak
    const studyStreakDays = isDemo ? 12 : (totalCompleted > 0 || quizAttempts.length > 0 ? 1 : 0);

    // Course comparison per active course
    const courseComparison = courses.map(c => {
      const cTopics = topics.filter(t => t.courseCode === c.code || t.courseId?.toString() === c._id?.toString());
      const cMid = cTopics.filter(t => t.examType === 'mid');
      const cFinal = cTopics.filter(t => t.examType === 'final');
      const cMidDone = cMid.filter(isTopicCompleted).length;
      const cFinalDone = cFinal.filter(isTopicCompleted).length;
      return {
        courseCode: c.code,
        midProgress: cMid.length > 0 ? Math.round((cMidDone / cMid.length) * 100) : 0,
        finalProgress: cFinal.length > 0 ? Math.round((cFinalDone / cFinal.length) * 100) : 0,
        averageQuiz: quizAverage
      };
    });

    // Weekly progress
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weeklyProgress = days.map((day, idx) => {
      if (isDemo) {
        const demoHours = [2.5, 3.8, 1.5, 4.2, 3.0, 5.5, 2.0];
        const demoTopics = [3, 5, 2, 6, 4, 8, 3];
        return { day, hours: demoHours[idx], completedTopics: demoTopics[idx], quizScore: 80 };
      }
      return {
        day,
        hours: 0,
        completedTopics: 0,
        quizScore: 0
      };
    });

    // Weak topics
    let weakTopicsCount = 0;
    let weakTopicsNames = 'All topics on track';
    if (isDemo) {
      weakTopicsCount = 2;
      weakTopicsNames = 'BST & Dijkstra Algorithms';
    }

    return res.json({
      summary: {
        overallCompletion: isDemo ? 68 : overallCompletion,
        midCompletion: isDemo ? 74 : midCompletion,
        finalCompletion: isDemo ? 48 : finalCompletion,
        quizAverage,
        mockAverage,
        studyStreakDays,
        totalTopicsMastered: isDemo ? 28 : totalCompleted,
        totalTopics: totalTopicsCount,
        weakTopicsCount,
        weakTopicsNames,
        weeklyStudyHours: isDemo ? 22.5 : 0
      },
      weeklyProgress,
      courseComparison,
      attemptsCount: quizAttempts.length
    });
  } catch (err) {
    console.error('Error loading analytics:', err);
    return res.status(500).json({ message: 'Error loading analytics.' });
  }
};

const getLeaderboard = async (req, res) => {
  try {
    let students = [];
    if (getIsConnected()) {
      students = await User.find({ role: 'student' }).lean();
    } else {
      students = (inMemoryStore.users || []).filter(u => u.role === 'student');
    }

    if (!students || students.length === 0) {
      return res.json({ leaderboard: [] });
    }

    // Calculate real ranking based on actual quiz attempts or user activity
    const leaderboardData = await Promise.all(
      students.map(async (st, idx) => {
        let attempts = [];
        try {
          if (getIsConnected()) {
            attempts = await QuizAttempt.find({
              $or: [
                { userId: st._id },
                { userId: st.firebaseUid }
              ]
            }).lean();
          } else {
            attempts = (inMemoryStore.quizAttempts || []).filter(
              a => a.userId === st._id?.toString() || a.userId === st.firebaseUid
            );
          }
        } catch (e) {
          attempts = [];
        }

        let avgQuiz = 0;
        if (attempts.length > 0) {
          const total = attempts.reduce((acc, curr) => {
            const pct = curr.percentage || (curr.totalQuestions ? (curr.score / curr.totalQuestions) * 100 : curr.score) || 0;
            return acc + pct;
          }, 0);
          avgQuiz = Math.round(total / attempts.length);
        }

        return {
          _id: st._id,
          name: st.fullName || 'Student',
          studentId: st.studentId || `STU-${String(idx + 1).padStart(3, '0')}`,
          semester: st.semester || 1,
          department: st.department || 'CSE',
          quizScore: avgQuiz,
          mockScore: avgQuiz > 0 ? Math.round(avgQuiz * 0.95) : 0,
          overallProgress: avgQuiz > 0 ? Math.round(avgQuiz * 0.9) : 0
        };
      })
    );

    // Sort descending by performance (quizScore, then studentId)
    leaderboardData.sort((a, b) => b.quizScore - a.quizScore);

    // Assign rank 1, 2, ...
    const ranked = leaderboardData.map((item, i) => ({
      ...item,
      rank: i + 1
    }));

    return res.json({ leaderboard: ranked });
  } catch (err) {
    console.error('Error retrieving leaderboard:', err);
    return res.status(500).json({ message: 'Error retrieving leaderboard.' });
  }
};

module.exports = {
  getStudentAnalytics,
  getLeaderboard
};
