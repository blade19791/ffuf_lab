const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.postLogin);
router.post('/api/login', authController.postApiLogin);

module.exports = router;
