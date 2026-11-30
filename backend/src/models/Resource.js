const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    courseCode: { type: String, required: true },
    chapterSegment: { type: String, default: '' },
    topicTitle: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, enum: ['video', 'article', 'docs', 'pdf'], default: 'video' },
    url: { type: String, required: true },
    source: { type: String, default: 'YouTube' },
    duration: { type: String, default: '15 mins' },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resource', resourceSchema);
