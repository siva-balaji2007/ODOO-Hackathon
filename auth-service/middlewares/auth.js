const jwt = require('jsonwebtoken');
const config = require('../config');

/**
 * Authentication Middleware
 * Validates the JWT Bearer token and attaches user identity to req.user.
 */
const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers['x-access-token'];

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        code: 'UNAUTHORIZED',
        message: 'Access token required. Please provide a valid Authorization Bearer token.'
      });
    }

    let token = authHeader;
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7).trim();
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        code: 'UNAUTHORIZED',
        message: 'Invalid authorization format. Expected "Bearer <token>".'
      });
    }

    const decoded = jwt.verify(token, config.jwtSecret);

    req.user = {
      userId: decoded.userId || decoded.id,
      id: decoded.id || decoded.userId,
      employeeId: decoded.employeeId,
      email: decoded.email,
      role: decoded.role || (decoded.isAdmin ? 'ADMIN' : 'EMPLOYEE'),
      isAdmin: decoded.role === 'ADMIN' || decoded.isAdmin === 1 ? 1 : 0
    };

    req.userId = req.user.userId;
    req.employeeId = req.user.employeeId;
    req.role = req.user.role;

    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        code: 'TOKEN_EXPIRED',
        message: 'Authentication token has expired. Please login again or refresh your token.'
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        code: 'INVALID_TOKEN',
        message: 'Invalid authentication token.'
      });
    }

    return res.status(401).json({
      success: false,
      code: 'UNAUTHORIZED',
      message: 'Authentication failed.'
    });
  }
};

/**
 * Role-based Authorization Middleware
 * @param {string[]|string} allowedRoles - Single role or array of allowed roles
 */
const authorize = (allowedRoles) => {
  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        code: 'UNAUTHORIZED',
        message: 'Authentication required before authorization check.'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        code: 'FORBIDDEN',
        message: `Access denied. Required role: [${roles.join(', ')}]. Current role: ${req.user.role}.`
      });
    }

    next();
  };
};

module.exports = {
  authenticate,
  authorize,
  auth: authenticate // Legacy alias
};