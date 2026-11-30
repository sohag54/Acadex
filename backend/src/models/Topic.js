const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema(
  {
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    courseCode: { type: String, required: true },
    examType: { type: String, enum: ['mid', 'final'], required: true },
    moduleTitle: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    learningObjectives: [{ type: String }],
    completedByUsers: [{ type: String }], // firebaseUids or User ObjectIds
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Topic', topicSchema);
