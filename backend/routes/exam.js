const express = require('express');
const { submitExam } = require('../controllers/examController');
const router = express.Router();

router.post('/submit', submitExam);

module.exports = router;
