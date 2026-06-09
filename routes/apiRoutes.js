const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

router.get('/users', apiController.getUsers);
router.get('/admin', apiController.getAdmin);
router.get('/debug', apiController.getDebug);
router.get('/health', apiController.getHealth);
router.get('/version', apiController.getVersion);

module.exports = router;
