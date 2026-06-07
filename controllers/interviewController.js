const Interview = require('../models/Interview');

// @desc    Schedule a new interview
// @route   POST /api/interviews
// @access  Public
exports.scheduleInterview = async (req, res) => {
  try {
    const interview = await Interview.create(req.body);
    res.status(201).json({ success: true, data: interview });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Get all interviews with Student and Company details
// @route   GET /api/interviews
// @access  Public
exports.getInterviews = async (req, res) => {
  try {
    // .populate() pulls the linked student & company records automatically
    const interviews = await Interview.find()
      .populate('student', 'name email') 
      .populate('company', 'name role ctc');

    res.status(200).json({ success: true, count: interviews.length, data: interviews });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
