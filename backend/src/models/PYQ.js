const mongoose = require('mongoose');

const pyqSchema = new mongoose.Schema(
  {
    department: { type: String, default: 'CSE' },
    courseCode: { type: String, required: true },
    courseName: { type: String, required: true },
    semester: { type: Number, required: true },
    examType: { type: String, enum: ['mid', 'final'], required: true },
    year: { type: Number, required: true },
    questionText: { type: String, default: '' },
    marks: { type: Number, default: 10 },
    solution: { type: String, default: '' },
    keyConcept: { type: String, default: '' },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    fileUrl: { type: String, default: '' },
    fileName: { type: String, default: '' },
    fileType: { type: String, enum: ['pdf', 'doc', 'image', 'text', 'none'], default: 'none' },
    fileSize: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PYQ', pyqSchema);
