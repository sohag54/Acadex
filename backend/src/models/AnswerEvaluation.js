const mongoose = require('mongoose');

const answerEvaluationSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    courseCode: { type: String, required: true },
    questionText: { type: String, required: true },
    studentAnswer: { type: String, required: true },
    score: { type: Number, required: true }, // e.g. 8 out of 10
    maxScore: { type: Number, default: 10 },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    missingPoints: [{ type: String }],
    improvementSuggestions: [{ type: String }],
    modelAnswer: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AnswerEvaluation', answerEvaluationSchema);
