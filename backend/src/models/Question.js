const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    courseCode: { type: String, required: true },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic' },
    topicTitle: { type: String, default: '' },
    examType: { type: String, enum: ['mid', 'final'], default: 'mid' },
    type: { type: String, enum: ['mcq', 'short', 'long'], required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    questionText: { type: String, required: true },
    options: [{ type: String }], // For MCQ
    correctAnswer: { type: String, default: '' }, // For MCQ index or text
    explanation: { type: String, default: '' },
    modelAnswer: { type: String, default: '' }, // For short/long answers
    keyPoints: [{ type: String }],
    status: { type: String, enum: ['draft', 'pending', 'approved', 'rejected'], default: 'approved' },
    createdBy: { type: String, default: 'system' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
