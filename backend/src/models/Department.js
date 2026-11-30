const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    totalSemesters: { type: Number, default: 8 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Department', departmentSchema);
