const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a student name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add an email address'],
    unique: true, // Prevents entering duplicate student emails
    trim: true
  },
  batch: {
    type: String,
    required: [true, 'Please add the graduation batch (e.g., 2026)']
  },
  skills: {
    type: [String], // Array of strings like ["JavaScript", "Node.js"]
    default: []
  },
  placementStatus: {
    type: String,
    enum: ['Unplaced', 'Interviewing', 'Placed'], // Strict options allowed
    default: 'Unplaced'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Student', StudentSchema);
