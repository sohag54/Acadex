const mongoose = require('mongoose');

const aiConversationSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, default: 'Academic Q&A Session' },
    messages: [
      {
        sender: { type: String, enum: ['user', 'assistant'], required: true },
        text: { type: String, required: true },
        timestamp: { type: Date, default: Date.now }
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('AIConversation', aiConversationSchema);
