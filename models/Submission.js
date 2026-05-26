// backend/models/Submission.js
const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  clientName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  businessName: { type: String },
  projectName: { type: String },
  selectedTemplate: { type: String, required: true },
  templateName: { type: String },
  headerSettings: { type: Object, required: true },
  footerSettings: { type: Object, required: true },
  styleSettings: { type: Object, required: true },
  layoutSettings: { type: Object, required: true },
  sectionOrder: { type: Array, required: true },
  notes: { type: String },
  status: { type: String, default: 'new' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Submission', submissionSchema);