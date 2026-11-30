const mongoose = require('mongoose');

const studyPlanSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    targetExamDate: { type: Date, required: true },
    dailyTimeAvailableHours: { type: Number, default: 3 },
    tasks: [
      {
        timeSlot: { type: String, required: true }, // e.g. "09:00 - 09:40"
        title: { type: String, required: true },
        courseCode: { type: String, default: '' },
        topicTitle: { type: String, default: '' },
        activityType: { type: String, enum: ['Review', 'Practice MCQs', 'Solve PYQs', 'AI Assessment', 'Mock Exam'], default: 'Review' },
        priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
        completed: { type: Boolean, default: false },
        estimatedMins: { type: Number, default: 30 }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudyPlan', studyPlanSchema);
