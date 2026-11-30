const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    studentId: {
      type: String,
      default: '',
    },
    department: {
      type: String,
      enum: ['CSE', 'EEE', 'CCE', 'ETE', 'BBA', 'QSIS', 'General'],
      default: 'CSE',
    },
    batch: {
      type: String,
      default: '54th',
    },
    semester: {
      type: Number,
      default: 5,
    },
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },
    profileImage: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('User', userSchema);
