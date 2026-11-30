const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    credits: { type: Number, default: 3.0 },
    department: { type: String, default: 'CSE' },
    semester: { type: Number, required: true },
    instructor: { type: String, default: 'Faculty Advisor' },
    description: { type: String, default: '' },
    midExamDate: { type: Date, default: null },
    finalExamDate: { type: Date, default: null },
    color: { type: String, default: 'indigo' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
