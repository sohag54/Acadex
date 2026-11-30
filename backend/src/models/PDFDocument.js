const mongoose = require('mongoose');

const pdfDocumentSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    fileName: { type: String, required: true },
    fileSize: { type: Number, default: 0 },
    totalPageCount: { type: Number, default: 1 },
    chunks: [
      {
        chunkIndex: Number,
        pageNumber: Number,
        text: String,
        tokenCount: Number
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model('PDFDocument', pdfDocumentSchema);
