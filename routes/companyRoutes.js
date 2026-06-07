const express = require('express');
const router = express.Router();
const { addCompany, getCompanies } = require('../controllers/companyController');

router.route('/')
  .post(addCompany)
  .get(getCompanies);

module.exports = router;
