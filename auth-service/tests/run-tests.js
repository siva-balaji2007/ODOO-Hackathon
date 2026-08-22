process.env.NODE_ENV = 'test';
process.env.DISABLE_EUREKA = 'true';
process.env.JWT_SECRET = 'TEST_SECRET_KEY_DAYFLOW_2026';
process.env.REFRESH_TOKEN_SECRET = 'TEST_REFRESH_SECRET_KEY_DAYFLOW_2026';
process.env.JWT_EXPIRATION = '1h';
process.env.REFRESH_TOKEN_EXPIRATION = '7d';

const assert = require('assert');
const request = require('supertest');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const mockDb = require('./mockDb');
const User = require('../models/user');

// Patch User mongoose model with mockDb methods
User.create = mockDb.create.bind(mockDb);
User.findOne = mockDb.findOne.bind(mockDb);
User.findById = mockDb.findById.bind(mockDb);
User.countDocuments = mockDb.countDocuments.bind(mockDb);
User.findByIdAndUpdate = mockDb.findByIdAndUpdate.bind(mockDb);
User.findOneAndUpdate = mockDb.findOneAndUpdate.bind(mockDb);

const app = require('../app');
const { authenticate, authorize } = require('../middlewares/auth');

let passedTests = 0;
let failedTests = 0;

async function runTest(name, fn) {
  try {
    await fn();
    console.log(`  ✓ PASS: ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ✗ FAIL: ${name}`);
    console.error(`    ${err.message}`);
    failedTests++;
  }
}

async function runAllTests() {
  console.log('\n========================================');
  console.log('   DAYFLOW AUTH MICROSERVICE TEST SUITE  ');
  console.log('========================================\n');

  // Group 1: Registration Tests
  console.log('--- 1. USER REGISTRATION ---');
  mockDb.reset();

  await runTest('Register valid EMPLOYEE', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP1001',
        email: 'employee1@example.com',
        password: 'SecurePassword123',
        role: 'EMPLOYEE'
      });

    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.token);
    assert.ok(res.body.user);
    assert.strictEqual(res.body.user.employeeId, 'EMP1001');
    assert.strictEqual(res.body.user.email, 'employee1@example.com');
    assert.strictEqual(res.body.user.role, 'EMPLOYEE');
    assert.strictEqual(res.body.user.password, undefined);
    assert.strictEqual(res.body.user.passwordHash, undefined);
  });

  await runTest('Register valid HR user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'HR2001',
        email: 'hr1@example.com',
        password: 'SecurePassword123',
        role: 'HR'
      });

    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.user.role, 'HR');
  });

  await runTest('Register valid ADMIN user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'ADM3001',
        email: 'admin1@example.com',
        password: 'SecurePassword123',
        role: 'ADMIN'
      });

    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.user.role, 'ADMIN');
  });

  await runTest('Reject registration with duplicate email', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP1002',
        email: 'employee1@example.com', // Duplicate
        password: 'SecurePassword123',
        role: 'EMPLOYEE'
      });

    assert.strictEqual(res.status, 409);
    assert.strictEqual(res.body.success, false);
    assert.strictEqual(res.body.code, 'EMAIL_ALREADY_EXISTS');
  });

  await runTest('Reject registration with duplicate employeeId', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP1001', // Duplicate
        email: 'employee2@example.com',
        password: 'SecurePassword123',
        role: 'EMPLOYEE'
      });

    assert.strictEqual(res.status, 409);
    assert.strictEqual(res.body.success, false);
    assert.strictEqual(res.body.code, 'EMPLOYEE_ALREADY_EXISTS');
  });

  await runTest('Reject registration with invalid role', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP1003',
        email: 'employee3@example.com',
        password: 'SecurePassword123',
        role: 'SUPERUSER' // Invalid
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.code, 'INVALID_ROLE');
  });

  await runTest('Reject registration with short password', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP1004',
        email: 'employee4@example.com',
        password: '123', // < 6 chars
        role: 'EMPLOYEE'
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.code, 'VALIDATION_ERROR');
  });

  await runTest('Reject registration with invalid email format', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP1005',
        email: 'invalid-email',
        password: 'SecurePassword123',
        role: 'EMPLOYEE'
      });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.code, 'VALIDATION_ERROR');
  });

  // Group 2: Login Tests
  console.log('\n--- 2. USER LOGIN ---');

  let authToken = '';
  let authRefreshToken = '';

  await runTest('Successful login with valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'employee1@example.com',
        password: 'SecurePassword123'
      });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.token);
    assert.ok(res.body.refreshToken);
    assert.strictEqual(res.body.user.employeeId, 'EMP1001');
    assert.strictEqual(res.body.user.role, 'EMPLOYEE');
    assert.strictEqual(res.body.user.password, undefined);

    authToken = res.body.token;
    authRefreshToken = res.body.refreshToken;
  });

  await runTest('Reject login with invalid password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'employee1@example.com',
        password: 'WrongPassword'
      });

    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.success, false);
    assert.strictEqual(res.body.code, 'INVALID_CREDENTIALS');
  });

  await runTest('Reject login with unknown email', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'nonexistent@example.com',
        password: 'SecurePassword123'
      });

    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.code, 'INVALID_CREDENTIALS');
  });

  await runTest('Reject login for suspended account', async () => {
    // Create suspended user
    const hash = await bcrypt.hash('Suspended123', 10);
    await mockDb.create({
      employeeId: 'EMP_SUSP',
      email: 'suspended@example.com',
      passwordHash: hash,
      role: 'EMPLOYEE',
      status: 'SUSPENDED'
    });

    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'suspended@example.com',
        password: 'Suspended123'
      });

    assert.strictEqual(res.status, 403);
    assert.strictEqual(res.body.code, 'ACCOUNT_SUSPENDED');
  });

  // Group 3: Current User (GET /api/auth/me)
  console.log('\n--- 3. CURRENT USER (GET /api/auth/me) ---');

  await runTest('GET /api/auth/me with valid Bearer token', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${authToken}`);

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.strictEqual(res.body.user.employeeId, 'EMP1001');
    assert.strictEqual(res.body.user.email, 'employee1@example.com');
    assert.strictEqual(res.body.user.role, 'EMPLOYEE');
  });

  await runTest('GET /api/auth/me without token (unauthenticated)', async () => {
    const res = await request(app).get('/api/auth/me');
    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.code, 'UNAUTHORIZED');
  });

  await runTest('GET /api/auth/me with malformed token', async () => {
    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', 'Bearer invalid-token-string');

    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.code, 'INVALID_TOKEN');
  });

  await runTest('GET /api/auth/me with expired token', async () => {
    // Generate expired token
    const expiredToken = jwt.sign(
      { userId: '000000000000000000000001', employeeId: 'EMP1001', role: 'EMPLOYEE' },
      process.env.JWT_SECRET,
      { expiresIn: '-1s' }
    );

    const res = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${expiredToken}`);

    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.code, 'TOKEN_EXPIRED');
  });

  // Group 4: JWT Claims & RBAC Middleware
  console.log('\n--- 4. JWT CLAIMS & ROLE-BASED ACCESS CONTROL ---');

  await runTest('JWT token contains required claims (userId, employeeId, role)', async () => {
    const decoded = jwt.decode(authToken);
    assert.ok(decoded.userId);
    assert.strictEqual(decoded.employeeId, 'EMP1001');
    assert.strictEqual(decoded.role, 'EMPLOYEE');
    assert.strictEqual(decoded.email, 'employee1@example.com');
  });

  await runTest('Role authorization middleware restricts access by role', async () => {
    const adminRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin1@example.com', password: 'SecurePassword123' });

    const adminToken = adminRes.body.token;

    // Build temporary test route with authorize middleware
    const testApp = require('express')();
    testApp.use(require('express').json());
    testApp.get('/admin-only', authenticate, authorize(['ADMIN']), (req, res) => {
      res.json({ success: true, message: 'Admin access granted' });
    });

    // Employee accessing admin route -> 403
    const empAttempt = await request(testApp)
      .get('/admin-only')
      .set('Authorization', `Bearer ${authToken}`);
    assert.strictEqual(empAttempt.status, 403);
    assert.strictEqual(empAttempt.body.code, 'FORBIDDEN');

    // Admin accessing admin route -> 200
    const adminAttempt = await request(testApp)
      .get('/admin-only')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.strictEqual(adminAttempt.status, 200);
    assert.strictEqual(adminAttempt.body.success, true);
  });

  // Group 5: Email Verification
  console.log('\n--- 5. EMAIL VERIFICATION ---');

  let verificationToken = '';

  await runTest('Regenerate / resend verification token', async () => {
    const res = await request(app)
      .post('/api/auth/resend-verification')
      .send({ email: 'employee1@example.com' });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.verificationToken);
    verificationToken = res.body.verificationToken;
  });

  await runTest('Verify email with valid token', async () => {
    const res = await request(app)
      .post('/api/auth/verify-email')
      .send({
        email: 'employee1@example.com',
        token: verificationToken
      });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.strictEqual(res.body.user.emailVerified, true);
  });

  await runTest('Reject resend verification for already verified email', async () => {
    const res = await request(app)
      .post('/api/auth/resend-verification')
      .send({ email: 'employee1@example.com' });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.code, 'EMAIL_ALREADY_VERIFIED');
  });

  // Group 6: Refresh Token & Logout
  console.log('\n--- 6. REFRESH TOKEN & LOGOUT ---');

  let newAccessToken = '';

  await runTest('Refresh access token with valid refresh token', async () => {
    const res = await request(app)
      .post('/api/auth/refresh')
      .send({ refreshToken: authRefreshToken });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.token);
    assert.ok(res.body.refreshToken);
    newAccessToken = res.body.token;
  });

  await runTest('Reject invalid refresh token', async () => {
    const res = await request(app)
      .post('/api/auth/refresh')
      .send({ refreshToken: 'invalid-refresh-token' });

    assert.strictEqual(res.status, 401);
    assert.strictEqual(res.body.code, 'INVALID_REFRESH_TOKEN');
  });

  await runTest('Logout successfully revokes refresh token', async () => {
    const res = await request(app)
      .post('/api/auth/logout')
      .set('Authorization', `Bearer ${newAccessToken}`);

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
  });

  // Group 7: Health & Legacy Compatibility
  console.log('\n--- 7. HEALTH CHECK & LEGACY ENDPOINTS ---');

  await runTest('GET /health returns health info', async () => {
    const res = await request(app).get('/health');
    assert.ok(res.status === 200 || res.status === 503);
    assert.strictEqual(res.body.service, 'auth-service');
  });

  await runTest('Legacy endpoint POST /trotti/auth/signup registers user', async () => {
    const res = await request(app)
      .post('/trotti/auth/signup')
      .send({
        username: 'legacy_user',
        email: 'legacy@example.com',
        password: 'LegacyPassword123',
        isAdmin: 0
      });

    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.user.email, 'legacy@example.com');
  });

  await runTest('Legacy endpoint POST /trotti/auth/signin signs in user', async () => {
    const res = await request(app)
      .post('/trotti/auth/signin')
      .send({
        email: 'legacy@example.com',
        password: 'LegacyPassword123'
      });

    assert.strictEqual(res.status, 200);
    assert.ok(res.body.token);
    assert.strictEqual(res.body.user.email, 'legacy@example.com');
  });

  // Group 8: Extra Validation & Route Aliases
  console.log('\n--- 8. EXTRA VALIDATIONS & ROUTE ALIASES ---');

  await runTest('Reject login with missing fields', async () => {
    const res = await request(app).post('/api/auth/login').send({});
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.code, 'VALIDATION_ERROR');
  });

  await runTest('Register with lowercase role converts to uppercase', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP_CASE',
        email: 'case_test@example.com',
        password: 'Password123',
        role: 'employee'
      });
    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.user.role, 'EMPLOYEE');
  });

  await runTest('Register without role defaults to EMPLOYEE', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        employeeId: 'EMP_DEFAULT',
        email: 'default_role@example.com',
        password: 'Password123'
      });
    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.body.user.role, 'EMPLOYEE');
  });

  await runTest('Case-insensitive email login works', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'EMPLOYEE1@EXAMPLE.COM',
        password: 'SecurePassword123'
      });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.user.email, 'employee1@example.com');
  });

  await runTest('Alternate alias POST /api/users/signup and /api/users/signin work', async () => {
    const signupRes = await request(app)
      .post('/api/users/signup')
      .send({
        employeeId: 'EMP_ALT',
        email: 'alt_user@example.com',
        password: 'AltPassword123'
      });
    assert.strictEqual(signupRes.status, 201);

    const signinRes = await request(app)
      .post('/api/users/signin')
      .send({
        email: 'alt_user@example.com',
        password: 'AltPassword123'
      });
    assert.strictEqual(signinRes.status, 200);
    assert.ok(signinRes.body.token);
  });

  await runTest('GET /api/health and GET /api/auth/health return 200/503', async () => {
    const res1 = await request(app).get('/api/health');
    assert.ok(res1.status === 200 || res1.status === 503);
    const res2 = await request(app).get('/api/auth/health');
    assert.ok(res2.status === 200 || res2.status === 503);
  });

  console.log('\n========================================');
  console.log(`Test Results: ${passedTests} passed, ${failedTests} failed`);
  console.log('========================================\n');

  if (failedTests > 0) {
    process.exit(1);
  }
}

runAllTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
