const PYQ = require('../models/PYQ');
const Course = require('../models/Course');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const { extractQuestionsFromText } = require('../services/aiService');
const { getIsConnected } = require('../config/db');
const { inMemoryStore } = require('../store/inMemoryStore');

const getPYQs = async (req, res) => {
  try {
    const { department, courseCode, semester, examType, year } = req.query;

    let list = [];
    if (getIsConnected()) {
      const query = {};
      if (department) query.department = department;
      if (courseCode) query.courseCode = courseCode.toUpperCase();
      if (semester) query.semester = parseInt(semester);
      if (examType) query.examType = examType;
      if (year) query.year = parseInt(year);

      list = await PYQ.find(query).sort({ year: -1, examType: 1 }).lean();
    } else {
      list = inMemoryStore.pyqs.filter(p => {
        if (department && p.department !== department) return false;
        if (courseCode && p.courseCode !== courseCode.toUpperCase()) return false;
        if (semester && p.semester !== parseInt(semester)) return false;
        if (examType && p.examType !== examType) return false;
        if (year && p.year !== parseInt(year)) return false;
        return true;
      });
    }

    return res.json({ pyqs: list });
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving Previous Year Questions.' });
  }
};

const createPYQ = async (req, res) => {
  try {
    const {
      courseCode,
      courseName,
      department = 'CSE',
      semester = 5,
      examType = 'mid',
      year = new Date().getFullYear(),
      marks = 10,
      keyConcept = '',
      difficulty = 'medium'
    } = req.body;

    let questionText = req.body.questionText || '';
    let solution = req.body.solution || '';

    if (!courseCode) {
      return res.status(400).json({ message: 'Course code is required.' });
    }

    // Process file attachment if uploaded
    let fileUrl = '';
    let fileName = '';
    let fileType = 'none';
    let fileSize = '';

    if (req.file) {
      fileUrl = `/uploads/pyq/${req.file.filename}`;
      fileName = req.file.originalname;
      const sizeInMB = req.file.size / (1024 * 1024);
      fileSize = sizeInMB >= 1 ? `${sizeInMB.toFixed(2)} MB` : `${Math.round(req.file.size / 1024)} KB`;

      const ext = path.extname(req.file.originalname).toLowerCase();
      if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
        fileType = 'image';
      } else if (['.doc', '.docx'].includes(ext)) {
        fileType = 'doc';
      } else if (ext === '.pdf') {
        fileType = 'pdf';
      } else {
        fileType = 'text';
      }
    }

    // Fallbacks if questionText or solution not provided when file is attached
    if (!questionText.trim()) {
      if (req.file) {
        questionText = `${courseCode} ${examType.toUpperCase()} Exam Question Paper (${year})`;
      } else {
        return res.status(400).json({ message: 'Please provide either question text or attach an exam paper file (PDF, DOC, Image).' });
      }
    }

    if (!solution.trim()) {
      if (req.file) {
        solution = 'Exam paper file attached. Refer to the attached document/image for full questions.';
      } else {
        solution = 'Model solution pending.';
      }
    }

    // Lookup course name if not supplied
    let resolvedCourseName = courseName;
    if (!resolvedCourseName) {
      if (getIsConnected()) {
        const c = await Course.findOne({ code: courseCode.toUpperCase() });
        resolvedCourseName = c ? c.name : courseCode.toUpperCase();
      } else {
        const c = (inMemoryStore.courses || []).find(x => x.code === courseCode.toUpperCase());
        resolvedCourseName = c ? c.name : courseCode.toUpperCase();
      }
    }

    const pyqData = {
      courseCode: courseCode.toUpperCase(),
      courseName: resolvedCourseName,
      department,
      semester: parseInt(semester) || 5,
      examType,
      year: parseInt(year) || new Date().getFullYear(),
      questionText,
      marks: parseInt(marks) || 10,
      solution,
      keyConcept,
      difficulty,
      fileUrl,
      fileName,
      fileType,
      fileSize
    };

    let createdPYQ = null;
    if (getIsConnected()) {
      createdPYQ = await PYQ.create(pyqData);
    } else {
      createdPYQ = {
        _id: `pyq-${Date.now()}`,
        ...pyqData,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      inMemoryStore.pyqs.unshift(createdPYQ);
    }

    return res.status(201).json({
      message: 'PYQ created successfully.',
      pyq: createdPYQ
    });
  } catch (err) {
    console.error('Error creating PYQ:', err);
    return res.status(500).json({ message: 'Failed to create PYQ.', error: err.message });
  }
};

const deletePYQ = async (req, res) => {
  try {
    const { id } = req.params;

    if (getIsConnected()) {
      await PYQ.findByIdAndDelete(id);
    } else {
      inMemoryStore.pyqs = inMemoryStore.pyqs.filter(p => p._id?.toString() !== id);
    }

    return res.json({ message: 'PYQ deleted successfully.' });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to delete PYQ.' });
  }
};

const updatePYQ = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      updateData.fileUrl = `/uploads/pyq/${req.file.filename}`;
      updateData.fileName = req.file.originalname;
      const sizeInMB = req.file.size / (1024 * 1024);
      updateData.fileSize = sizeInMB >= 1 ? `${sizeInMB.toFixed(2)} MB` : `${Math.round(req.file.size / 1024)} KB`;
      const ext = path.extname(req.file.originalname).toLowerCase();
      if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) {
        updateData.fileType = 'image';
      } else if (['.doc', '.docx'].includes(ext)) {
        updateData.fileType = 'doc';
      } else if (ext === '.pdf') {
        updateData.fileType = 'pdf';
      } else {
        updateData.fileType = 'text';
      }
    }

    if (getIsConnected()) {
      const updated = await PYQ.findByIdAndUpdate(id, updateData, { new: true });
      return res.json({ message: 'PYQ updated successfully.', pyq: updated });
    } else {
      const idx = inMemoryStore.pyqs.findIndex(p => p._id?.toString() === id);
      if (idx !== -1) {
        inMemoryStore.pyqs[idx] = { ...inMemoryStore.pyqs[idx], ...updateData, updatedAt: new Date() };
        return res.json({ message: 'PYQ updated successfully.', pyq: inMemoryStore.pyqs[idx] });
      }
      return res.status(404).json({ message: 'PYQ not found.' });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update PYQ.' });
  }
};

const extractPDFQuestions = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a PDF or exam paper file to extract.' });
    }

    const { courseCode = 'COURSE' } = req.body;
    let rawText = '';

    const ext = path.extname(req.file.originalname).toLowerCase();
    if (ext === '.pdf') {
      const buffer = fs.readFileSync(req.file.path);
      const pdfData = await pdfParse(buffer);
      rawText = pdfData.text || '';
    } else {
      try {
        rawText = fs.readFileSync(req.file.path, 'utf8');
      } catch (e) {
        rawText = `Exam document ${req.file.originalname} uploaded.`;
      }
    }

    const fileUrl = `/uploads/pyq/${req.file.filename}`;
    const questions = await extractQuestionsFromText(rawText, courseCode);

    return res.json({
      success: true,
      message: `Successfully extracted ${questions.length} questions from ${req.file.originalname}. You can now review, edit, or adjust marks before saving!`,
      fileName: req.file.originalname,
      fileUrl,
      questions
    });
  } catch (err) {
    console.error('Extract PDF Questions Error:', err);
    return res.status(500).json({ message: 'Failed to extract questions from PDF.', error: err.message });
  }
};

const bulkCreatePYQ = async (req, res) => {
  try {
    const {
      courseCode,
      courseName,
      department = 'CSE',
      semester = 5,
      examType = 'mid',
      year = new Date().getFullYear(),
      fileUrl = '',
      fileName = '',
      questions = []
    } = req.body;

    if (!courseCode || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ message: 'Course code and at least one question are required.' });
    }

    let resolvedCourseName = courseName;
    if (!resolvedCourseName) {
      if (getIsConnected()) {
        const c = await Course.findOne({ code: courseCode.toUpperCase() });
        resolvedCourseName = c ? c.name : courseCode.toUpperCase();
      } else {
        const c = (inMemoryStore.courses || []).find(x => x.code === courseCode.toUpperCase());
        resolvedCourseName = c ? c.name : courseCode.toUpperCase();
      }
    }

    const createdList = [];

    for (const q of questions) {
      const pyqData = {
        courseCode: courseCode.toUpperCase(),
        courseName: resolvedCourseName,
        department,
        semester: parseInt(semester) || 5,
        examType,
        year: parseInt(year) || new Date().getFullYear(),
        questionText: q.questionText || 'Exam Question',
        marks: parseInt(q.marks) || 10,
        solution: q.solution || 'Model solution pending.',
        keyConcept: q.keyConcept || `${courseCode} Core Concept`,
        fileUrl,
        fileName,
        fileType: fileName.endsWith('.pdf') ? 'pdf' : (fileName ? 'doc' : 'none'),
        fileSize: ''
      };

      if (getIsConnected()) {
        const saved = await PYQ.create(pyqData);
        createdList.push(saved);
      } else {
        const saved = {
          _id: `pyq-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          ...pyqData,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        inMemoryStore.pyqs.unshift(saved);
        createdList.push(saved);
      }
    }

    return res.status(201).json({
      success: true,
      message: `Successfully saved ${createdList.length} verified questions to the Question & Mock Test Bank!`,
      count: createdList.length,
      questions: createdList
    });
  } catch (err) {
    console.error('Bulk Create PYQ Error:', err);
    return res.status(500).json({ message: 'Error bulk saving questions.', error: err.message });
  }
};

module.exports = {
  getPYQs,
  createPYQ,
  deletePYQ,
  updatePYQ,
  extractPDFQuestions,
  bulkCreatePYQ
};
