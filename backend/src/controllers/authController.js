const User = require('../models/User');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const getProfile = async (req, res) => {
  try {
    return res.json({ user: req.user });
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving user profile.' });
  }
};

const registerUser = async (req, res) => {
  try {
    const { firebaseUid, fullName, email, studentId, department, batch, semester } = req.body;

    if (!firebaseUid || !fullName || !email) {
      return res.status(400).json({ message: 'Missing required profile fields (firebaseUid, fullName, email).' });
    }

    const ADMIN_EMAILS = [
      'muhammadashikurrahman2892@gmail.com'
    ];
    const isAdminEmail = email && ADMIN_EMAILS.includes(email.toLowerCase());
    const assignedRole = isAdminEmail ? 'admin' : 'student';

    let existingUser = null;
    if (getIsConnected()) {
      existingUser = await User.findOne({ $or: [{ firebaseUid }, { email }] });
      if (existingUser) {
        if (isAdminEmail && existingUser.role !== 'admin') {
          existingUser.role = 'admin';
          await existingUser.save();
        }
        return res.json({ message: 'User profile already exists.', user: existingUser });
      }

      const newUser = await User.create({
        firebaseUid,
        fullName,
        email: email.toLowerCase(),
        studentId: studentId || (isAdminEmail ? 'ADM-002' : ''),
        department: department || 'CSE',
        batch: batch || (isAdminEmail ? 'Faculty' : '54th'),
        semester: semester || (isAdminEmail ? 8 : 5),
        role: assignedRole,
      });

      return res.status(201).json({ message: 'User profile registered successfully.', user: newUser });
    } else {
      existingUser = inMemoryStore.users.find(u => u.firebaseUid === firebaseUid || u.email === email);
      if (existingUser) {
        if (isAdminEmail && existingUser.role !== 'admin') {
          existingUser.role = 'admin';
        }
        return res.json({ message: 'User profile already exists.', user: existingUser });
      }

      const newUser = {
        _id: `mem-user-${Date.now()}`,
        firebaseUid,
        fullName,
        email: email.toLowerCase(),
        studentId: studentId || (isAdminEmail ? 'ADM-002' : '2023-1-60-001'),
        department: department || 'CSE',
        batch: batch || (isAdminEmail ? 'Faculty' : '54th'),
        semester: semester || (isAdminEmail ? 8 : 5),
        role: assignedRole,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      inMemoryStore.users.push(newUser);
      return res.status(201).json({ message: 'User profile registered successfully (in-memory).', user: newUser });
    }
  } catch (err) {
    console.error('Register Error:', err);
    return res.status(500).json({ message: 'Failed to create user profile.', error: err.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { fullName, department, batch, semester, studentId, profileImage } = req.body;
    const user = req.user;

    if (getIsConnected()) {
      const updated = await User.findByIdAndUpdate(
        user._id,
        {
          ...(fullName && { fullName }),
          ...(department && { department }),
          ...(batch && { batch }),
          ...(semester && { semester }),
          ...(studentId && { studentId }),
          ...(profileImage && { profileImage }),
        },
        { new: true }
      );
      return res.json({ message: 'Profile updated successfully.', user: updated });
    } else {
      if (fullName) user.fullName = fullName;
      if (department) user.department = department;
      if (batch) user.batch = batch;
      if (semester) user.semester = semester;
      if (studentId) user.studentId = studentId;
      if (profileImage) user.profileImage = profileImage;
      return res.json({ message: 'Profile updated successfully.', user });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update profile.' });
  }
};

module.exports = {
  getProfile,
  registerUser,
  updateProfile
};
