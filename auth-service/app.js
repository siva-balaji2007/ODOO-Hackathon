const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const config = require('./config');
const eurekaHelper = require('./eureka/eureka.helper');
const { seedAdminUser } = require('./config/seed');

const authRouter = require('./routes/auth');
const usersRouter = require('./routes/users');
const authController = require('./controllers/authController');

const app = express();

// Middlewares
app.use(cors());
if (process.env.NODE_ENV !== 'test') {
  app.use(logger('dev'));
}
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Root & Health check routes
app.get('/', (req, res, next) => {
  if (req.path === '/') {
    return res.json({
      name: 'DAYFLOW Auth Microservice',
      status: 'UP',
      version: '1.0.0'
    });
  }
  next();
});

app.get('/health', authController.healthCheck);
app.get('/api/health', authController.healthCheck);

// DAYFLOW Auth Routes (Mount on /api/auth, /auth, and root / to support Zuul proxy stripped paths)
app.use('/api/auth', authRouter);
app.use('/auth', authRouter);
app.use('/', authRouter);

// Legacy & User Routes
app.use('/', usersRouter);

// Eureka Registration
if (process.env.NODE_ENV !== 'test') {
  const port = process.env.PORT || 3000;
  eurekaHelper.registerWithEureka(config.eurekaAppName, port);
}

// 404 handler (JSON response)
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    code: 'NOT_FOUND',
    message: `Endpoint ${req.method} ${req.originalUrl} not found`
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('[Error]', err);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    code: err.code || 'INTERNAL_SERVER_ERROR',
    message: err.message || 'Internal Server Error'
  });
});

// MongoDB Connection
if (process.env.NODE_ENV !== 'test') {
  mongoose.connect(config.mongodbUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log('[Database] MongoDB connected successfully to:', config.mongodbUrl.replace(/:([^:@]{1,})@/, ':****@'));
    seedAdminUser();
  })
  .catch((err) => {
    console.error('[Database] MongoDB connection error:', err.message);
  });
}

module.exports = app;
