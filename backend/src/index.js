const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const { seedData } = require('./seed/seedData');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

const path = require('path');
const fs = require('fs');

const app = express();

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middlewares
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadsDir));

// Initialize DB & Seed Data
connectDB().then(() => {
  seedData();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'Acadex — Smart Academic Tracking & Exam Preparation System',
    timestamp: new Date()
  });
});

// Mount REST API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/syllabus', require('./routes/syllabusRoutes'));
app.use('/api/questions', require('./routes/questionRoutes'));
app.use('/api/quiz', require('./routes/quizRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/pdf', require('./routes/pdfRoutes'));
app.use('/api/pyq', require('./routes/pyqRoutes'));
app.use('/api/resources', require('./routes/resourceRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Centralized error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[Acadex Server]: Server running on port ${PORT}`);
});
