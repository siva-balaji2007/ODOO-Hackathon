const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  get port() {
    return parseInt(process.env.PORT, 10) || 3000;
  },
  get mongodbUrl() {
    return process.env.MONGODB_URL || 'mongodb://127.0.0.1:27017/auth';
  },
  get jwtSecret() {
    return process.env.JWT_SECRET || 'DAYFLOW_SECURE_JWT_SECRET_KEY_2026';
  },
  get jwtExpiration() {
    return process.env.JWT_EXPIRATION || '24h';
  },
  get refreshTokenSecret() {
    return process.env.REFRESH_TOKEN_SECRET || 'DAYFLOW_SECURE_REFRESH_SECRET_KEY_2026';
  },
  get refreshTokenExpiration() {
    return process.env.REFRESH_TOKEN_EXPIRATION || '7d';
  },
  get eurekaHost() {
    return process.env.EUREKA_HOST || 'discovery';
  },
  get eurekaPort() {
    return parseInt(process.env.EUREKA_PORT, 10) || 8761;
  },
  get eurekaAppName() {
    return process.env.EUREKA_APP_NAME || 'auth-service';
  },
  get seedAdmin() {
    return process.env.SEED_ADMIN !== 'false';
  },
  get adminSeed() {
    return {
      employeeId: process.env.DAYFLOW_ADMIN_EMPLOYEE_ID || 'ADM001',
      email: process.env.DAYFLOW_ADMIN_EMAIL || 'sivabalajij4@gmail.com',
      password: process.env.DAYFLOW_ADMIN_PASSWORD || '123456789',
      role: 'ADMIN'
    };
  }
};
