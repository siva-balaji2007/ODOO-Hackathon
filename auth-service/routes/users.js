const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate, authorize } = require('../middlewares/auth');

// Legacy routes preserved for backward compatibility
router.post('/trotti/auth/signup', authController.register);
router.post('/trotti/auth/signin', authController.login);

// Alternate API mappings
router.post('/api/users/signup', authController.register);
router.post('/api/users/signin', authController.login);

// Protected Admin HR Provisioning Aliases
router.post('/api/users/hr', authenticate, authorize(['ADMIN']), authController.provisionHr);
router.get('/api/users/hr', authenticate, authorize(['ADMIN']), authController.getHrUsers);
router.post('/provision-hr', authenticate, authorize(['ADMIN']), authController.provisionHr);
router.get('/users/hr', authenticate, authorize(['ADMIN']), authController.getHrUsers);

// Direct root aliases
router.post('/signup', authController.register);
router.post('/register', authController.register);
router.post('/signin', authController.login);
router.post('/login', authController.login);
router.get('/me', authenticate, authController.getMe);
router.post('/logout', authenticate, authController.logout);

module.exports = router;
