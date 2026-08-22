const authController = require('./authController');

// Export DAYFLOW auth functions alongside legacy aliases
module.exports = {
  signup: authController.register,
  signin: authController.login,
  register: authController.register,
  login: authController.login,
  getMe: authController.getMe,
  verifyEmail: authController.verifyEmail,
  resendVerification: authController.resendVerification,
  refreshToken: authController.refreshToken,
  logout: authController.logout,
  healthCheck: authController.healthCheck
};