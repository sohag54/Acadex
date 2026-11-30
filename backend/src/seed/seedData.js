const { inMemoryStore } = require('../store/inMemoryStore');

const seedData = async () => {
  console.log('[Acadex Seeding]: Preparing rich realistic CSE curriculum seed data...');

  // 1. Departments
  const departments = [
    { _id: 'dept-cse', code: 'CSE', name: 'Computer Science & Engineering', description: 'Department of Computer Science & Engineering', totalSemesters: 8 },
    { _id: 'dept-eee', code: 'EEE', name: 'Electrical & Electronic Engineering', description: 'Department of Electrical & Electronic Engineering', totalSemesters: 8 },
    { _id: 'dept-cce', code: 'CCE', name: 'Computer & Communication Engineering', description: 'Department of Computer & Communication Engineering', totalSemesters: 8 },
    { _id: 'dept-ete', code: 'ETE', name: 'Electronics & Telecommunication Engineering', description: 'Department of Telecommunication Engineering', totalSemesters: 8 },
    { _id: 'dept-bba', code: 'BBA', name: 'Business Administration', description: 'School of Business Administration', totalSemesters: 8 },
    { _id: 'dept-qsis', code: 'QSIS', name: 'Quranic Sciences & Islamic Studies', description: 'Department of Islamic Studies', totalSemesters: 8 },
  ];

  // 2. Courses - Cleared for Admin customization
  const courses = [];

  // 3. Independent Mid & Final Syllabus Topics - Cleared for Admin customization
  const topics = [];

  // 4. Questions - Cleared for Admin customization
  const questions = [];

  // 5. PYQs - Cleared for Admin customization
  const pyqs = [];

  // 6. Resources - Cleared for Admin customization
  const resources = [];

  // Populate inMemoryStore
  inMemoryStore.departments = departments;
  inMemoryStore.courses = courses;
  inMemoryStore.topics = topics;
  inMemoryStore.questions = questions;
  inMemoryStore.pyqs = pyqs;
  inMemoryStore.resources = resources;

  // Set Muhammad Ashikur Rahman as the sole administrator
  inMemoryStore.users = [
    {
      _id: 'user-admin-ashikur',
      firebaseUid: 'muhammadashikurrahman2892@gmail.com',
      fullName: 'Muhammad Ashikur Rahman (Admin)',
      email: 'muhammadashikurrahman2892@gmail.com',
      studentId: 'ADM-001',
      department: 'CSE',
      batch: 'Faculty',
      semester: 8,
      role: 'admin',
      profileImage: ''
    }
  ];

  console.log('[Acadex Seeding]: Seed data loaded into memory successfully.');
};

module.exports = { seedData };
