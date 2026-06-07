const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a company name'],
    unique: true,
    trim: true
  },
  role: {
    type: String,
    required: [true, 'Please add the job profile/role (e.g., SDE)']
  },
  ctc: {
    type: Number, // Package in LPA (Lakhs Per Annum)
    required: [true, 'Please add the package/CTC offer']
  },
  location: {
    type: String,
    default: 'Remote'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Company', CompanySchema);
