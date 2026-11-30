const mongoose = require('mongoose');

const quizAttemptSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true }, // firebaseUid or ObjectId
    courseCode: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, enum: ['practice', 'mock_mid', 'mock_final'], default: 'practice' },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    correctCount: { type: Number, required: true },
    incorrectCount: { type: Number, required: true },
    timeSpentSeconds: { type: Number, default: 0 },
    topicPerformance: [
      {
        topicTitle: String,
        correct: Number,
        total: Number,
      }
    ],
    weakTopicsIdentified: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('QuizAttempt', quizAttemptSchema);
