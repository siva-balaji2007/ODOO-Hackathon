const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate, authorize } = require('../middlewares/auth');

// Public authentication routes
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/verify-email', authController.verifyEmail);
router.post('/resend-verification', authController.resendVerification);
router.post('/refresh', authController.refreshToken);
router.get('/health', authController.healthCheck);

// Protected routes
router.get('/me', authenticate, authController.getMe);
router.post('/logout', authenticate, authController.logout);

// Admin-Only HR Provisioning & Management Routes
router.post('/provision-hr', authenticate, authorize(['ADMIN']), authController.provisionHr);
router.get('/users/hr', authenticate, authorize(['ADMIN']), authController.getHrUsers);

module.exports = router;
