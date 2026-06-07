const express = require('express');
const router = express.Router();
const { 
  createStudent, 
  getStudents, 
  updateStudent, 
  deleteStudent 
} = require('../controllers/studentController');

// Root routes: /api/students
router.route('/')
  .post(createStudent)
  .get(getStudents);

// ID-specific routes: /api/students/:id
router.route('/:id')
  .put(updateStudent)
  .delete(deleteStudent);

module.exports = router;
