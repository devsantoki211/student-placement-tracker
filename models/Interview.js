const mongoose = require('mongoose');

const InterviewSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student', // Connects directly to the Student model
    required: [true, 'An interview must belong to a student']
  },
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company', // Connects directly to the Company model
    required: [true, 'An interview must be with a company']
  },
  interviewDate: {
    type: Date,
    required: [true, 'Please specify the interview date']
  },
  result: {
    type: String,
    enum: ['Pending', 'Selected', 'Rejected'],
    default: 'Pending'
  }
});

module.exports = mongoose.model('Interview', InterviewSchema);
