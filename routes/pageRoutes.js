const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');

router.get('/', pageController.getHome);

router.get('/admin', pageController.getAdminDir);
router.get('/backup', pageController.getBackupDir);
router.get('/uploads', pageController.getUploadsDir);
router.get('/api', pageController.getApiDir);
router.get('/dev', pageController.getDevDir);
router.get('/secret', pageController.getSecretDir);

router.get('/robots.txt', pageController.getRobotsTxt);
router.get('/backup.zip', pageController.getBackupZip);
router.get('/config.json', pageController.getConfigJson);
router.get('/admin.php', pageController.getAdminPhp);
router.get('/test.php', pageController.getTestPhp);

router.get('/profile', pageController.getProfile);

module.exports = router;
