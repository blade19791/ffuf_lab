const express = require('express');
const router = express.Router();

const pageRoutes = require('./pageRoutes');
const authRoutes = require('./authRoutes');
const apiRoutes = require('./apiRoutes');

router.use('/', pageRoutes);
router.use('/', authRoutes);
router.use('/api', apiRoutes);

module.exports = router;
