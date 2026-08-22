const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate } = require('../middlewares/auth');

// Legacy routes preserved for backward compatibility
router.post('/trotti/auth/signup', authController.register);
router.post('/trotti/auth/signin', authController.login);

// Alternate API mappings
router.post('/api/users/signup', authController.register);
router.post('/api/users/signin', authController.login);

// Direct root aliases
router.post('/signup', authController.register);
router.post('/signin', authController.login);

module.exports = router;
