const mongoose = require('mongoose');

const mockTestSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    courseCode: { type: String, required: true },
    courseName: { type: String, required: true },
    examType: { type: String, enum: ['mid', 'final'], required: true },
    durationMinutes: { type: Number, default: 45 },
    totalMarks: { type: Number, default: 50 },
    questions: [
      {
        questionText: { type: String, required: true },
        options: [{ type: String }],
        correctAnswer: { type: String, required: true },
        explanation: { type: String, default: '' },
        marks: { type: Number, default: 5 },
        topicTitle: { type: String, default: '' }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('MockTest', mockTestSchema);
