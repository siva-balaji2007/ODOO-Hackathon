const crypto = require('crypto');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/user');
const config = require('../config');

/**
 * Generate standard DAYFLOW JWT
 */
const generateToken = (user) => {
  const payload = {
    userId: user._id.toString(),
    employeeId: user.employeeId,
    email: user.email,
    role: user.role,
    id: user._id.toString(),
    isAdmin: user.role === 'ADMIN' ? 1 : 0
  };

  return jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiration,
    algorithm: 'HS256'
  });
};

/**
 * Generate Refresh Token
 */
const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      userId: user._id.toString(),
      tokenVersion: user.updatedAt ? user.updatedAt.getTime() : Date.now()
    },
    config.refreshTokenSecret,
    {
      expiresIn: config.refreshTokenExpiration,
      algorithm: 'HS256'
    }
  );
};

const register = async (req, res) => {
  try {
    let { employeeId, email, password, username } = req.body;

    // Normalize inputs
    email = email ? email.toLowerCase().trim() : '';
    employeeId = employeeId ? employeeId.trim() : (username ? username.trim() : '');
    
    // Public registration MUST always force EMPLOYEE role to prevent unauthorized role escalation
    const role = 'EMPLOYEE';

    // Validations
    if (!email) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Email is required'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Invalid email address format'
      });
    }

    if (!password) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Password is required'
      });
    }

    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Password must be at least 6 characters long'
      });
    }

    if (!employeeId) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Employee ID is required'
      });
    }

    const allowedRoles = ['EMPLOYEE', 'HR', 'ADMIN'];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_ROLE',
        message: `Invalid role "${role}". Allowed roles are: ${allowedRoles.join(', ')}`
      });
    }

    // Check duplicate email
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        code: 'EMAIL_ALREADY_EXISTS',
        message: 'A user with this email already exists'
      });
    }

    // Check duplicate employeeId
    const existingEmp = await User.findOne({ employeeId });
    if (existingEmp) {
      return res.status(409).json({
        success: false,
        code: 'EMPLOYEE_ALREADY_EXISTS',
        message: 'A user with this employee ID already exists'
      });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    const user = await User.create({
      employeeId,
      email,
      passwordHash,
      role,
      status: 'ACTIVE',
      emailVerified: false,
      verificationToken,
      verificationTokenExpires,
      username: username || employeeId
    });

    const token = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      refreshToken,
      user: user.toAuthJSON()
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred during registration'
    });
  }
};

/**
 * Login User
 * POST /api/auth/login
 */
const login = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Email and password are required'
      });
    }

    email = email.toLowerCase().trim();

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password'
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash || user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password'
      });
    }

    if (user.status === 'SUSPENDED') {
      return res.status(403).json({
        success: false,
        code: 'ACCOUNT_SUSPENDED',
        message: 'Your account is suspended. Please contact HR.'
      });
    }

    const token = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      refreshToken,
      user: {
        userId: user._id.toString(),
        employeeId: user.employeeId,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred during login'
    });
  }
};

/**
 * Get Current Authenticated User
 * GET /api/auth/me
 */
const getMe = async (req, res) => {
  try {
    const userId = req.userId || (req.user && (req.user.userId || req.user.id));
    if (!userId) {
      return res.status(401).json({
        success: false,
        code: 'UNAUTHORIZED',
        message: 'User is not authenticated'
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        code: 'USER_NOT_FOUND',
        message: 'User profile not found'
      });
    }

    return res.status(200).json({
      success: true,
      user: user.toAuthJSON()
    });
  } catch (error) {
    console.error('GetMe error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An error occurred while fetching user profile'
    });
  }
};

/**
 * Verify Email
 * POST /api/auth/verify-email
 */
const verifyEmail = async (req, res) => {
  try {
    const { token, verificationToken, email } = req.body;
    const tokenToVerify = token || verificationToken;

    if (!tokenToVerify) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Verification token is required'
      });
    }

    const query = { verificationToken: tokenToVerify };
    if (email) {
      query.email = email.toLowerCase().trim();
    }

    const user = await User.findOne(query);
    if (!user) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_VERIFICATION_TOKEN',
        message: 'Invalid or expired verification token'
      });
    }

    if (user.verificationTokenExpires && user.verificationTokenExpires < new Date()) {
      return res.status(400).json({
        success: false,
        code: 'TOKEN_EXPIRED',
        message: 'Verification token has expired. Please request a new one.'
      });
    }

    user.emailVerified = true;
    user.verificationToken = null;
    user.verificationTokenExpires = null;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      user: user.toAuthJSON()
    });
  } catch (error) {
    console.error('VerifyEmail error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An error occurred during email verification'
    });
  }
};

/**
 * Resend Verification Email Token
 * POST /api/auth/resend-verification
 */
const resendVerification = async (req, res) => {
  try {
    let { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Email is required'
      });
    }

    email = email.toLowerCase().trim();
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        code: 'USER_NOT_FOUND',
        message: 'User with this email not found'
      });
    }

    if (user.emailVerified) {
      return res.status(400).json({
        success: false,
        code: 'EMAIL_ALREADY_VERIFIED',
        message: 'Email is already verified'
      });
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    user.verificationToken = verificationToken;
    user.verificationTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Verification token generated successfully',
      verificationToken
    });
  } catch (error) {
    console.error('ResendVerification error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An error occurred while regenerating verification token'
    });
  }
};

/**
 * Refresh Access Token
 * POST /api/auth/refresh
 */
const refreshToken = async (req, res) => {
  try {
    const { refreshToken: incomingRefreshToken } = req.body;

    if (!incomingRefreshToken) {
      return res.status(400).json({
        success: false,
        code: 'REFRESH_TOKEN_REQUIRED',
        message: 'Refresh token is required'
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(incomingRefreshToken, config.refreshTokenSecret);
    } catch (err) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_REFRESH_TOKEN',
        message: 'Invalid or expired refresh token'
      });
    }

    const user = await User.findOne({
      _id: decoded.userId || decoded.id,
      refreshToken: incomingRefreshToken
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        code: 'INVALID_REFRESH_TOKEN',
        message: 'Refresh token is invalid or has been revoked'
      });
    }

    if (user.status === 'SUSPENDED') {
      return res.status(403).json({
        success: false,
        code: 'ACCOUNT_SUSPENDED',
        message: 'Account is suspended'
      });
    }

    const newAccessToken = generateToken(user);
    const newRefreshToken = generateRefreshToken(user);

    user.refreshToken = newRefreshToken;
    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Token refreshed successfully',
      token: newAccessToken,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    console.error('RefreshToken error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An error occurred during token refresh'
    });
  }
};

/**
 * Logout
 * POST /api/auth/logout
 */
const logout = async (req, res) => {
  try {
    const userId = req.userId || (req.user && (req.user.userId || req.user.id));
    const { refreshToken: incomingToken } = req.body;

    if (userId) {
      await User.findByIdAndUpdate(userId, { refreshToken: null });
    } else if (incomingToken) {
      await User.findOneAndUpdate({ refreshToken: incomingToken }, { refreshToken: null });
    }

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An error occurred during logout'
    });
  }
};

/**
 * Health check endpoint
 * GET /health
 */
const healthCheck = (req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatusMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };

  const isHealthy = dbState === 1 || dbState === 2;

  return res.status(isHealthy ? 200 : 503).json({
    status: isHealthy ? 'UP' : 'DOWN',
    service: 'auth-service',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: dbStatusMap[dbState] || 'unknown'
  });
};

/**
 * Provision HR Account (Admin Only)
 * POST /api/auth/provision-hr or POST /api/users/hr
 */
const provisionHr = async (req, res) => {
  try {
    let { employeeId, email, password, username, name } = req.body;

    email = email ? email.toLowerCase().trim() : '';
    employeeId = employeeId ? employeeId.trim() : '';

    if (!email || !password || !employeeId) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Email, password, and employeeId are required to provision an HR account.'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        code: 'VALIDATION_ERROR',
        message: 'Invalid email address format'
      });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        code: 'EMAIL_ALREADY_EXISTS',
        message: 'A user with this email already exists'
      });
    }

    const existingEmp = await User.findOne({ employeeId });
    if (existingEmp) {
      return res.status(409).json({
        success: false,
        code: 'EMPLOYEE_ALREADY_EXISTS',
        message: 'A user with this employee ID already exists'
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const hrUser = await User.create({
      employeeId,
      email,
      passwordHash,
      role: 'HR',
      status: 'ACTIVE',
      emailVerified: true,
      username: username || name || employeeId
    });

    return res.status(201).json({
      success: true,
      message: 'HR account provisioned successfully',
      user: hrUser.toAuthJSON()
    });
  } catch (error) {
    console.error('HR provisioning error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred during HR provisioning'
    });
  }
};

/**
 * Get All HR Users (Admin Only)
 * GET /api/auth/users/hr
 */
const getHrUsers = async (req, res) => {
  try {
    const hrUsers = await User.find({ role: 'HR' }).select('-passwordHash -refreshToken');
    return res.status(200).json({
      success: true,
      users: hrUsers.map(u => u.toAuthJSON())
    });
  } catch (error) {
    console.error('Get HR users error:', error);
    return res.status(500).json({
      success: false,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An error occurred while fetching HR users'
    });
  }
};

module.exports = {
  register,
  login,
  getMe,
  verifyEmail,
  resendVerification,
  refreshToken,
  logout,
  healthCheck,
  provisionHr,
  getHrUsers,
  generateToken,
  generateRefreshToken
};

