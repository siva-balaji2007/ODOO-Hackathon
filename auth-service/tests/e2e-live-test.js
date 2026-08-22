process.env.NODE_ENV = 'test';
process.env.DISABLE_EUREKA = 'true';
process.env.JWT_SECRET = 'DAYFLOW_E2E_SECRET_KEY_2026';
process.env.REFRESH_TOKEN_SECRET = 'DAYFLOW_E2E_REFRESH_SECRET_2026';
process.env.JWT_EXPIRATION = '1h';
process.env.REFRESH_TOKEN_EXPIRATION = '7d';
process.env.PORT = '3000';

const http = require('http');
const assert = require('assert');
const mockDb = require('./mockDb');
const User = require('../models/user');

// Patch User mongoose model with mockDb methods for standalone live testing
User.create = mockDb.create.bind(mockDb);
User.findOne = mockDb.findOne.bind(mockDb);
User.findById = mockDb.findById.bind(mockDb);
User.countDocuments = mockDb.countDocuments.bind(mockDb);
User.findByIdAndUpdate = mockDb.findByIdAndUpdate.bind(mockDb);
User.findOneAndUpdate = mockDb.findOneAndUpdate.bind(mockDb);

const app = require('../app');

const BASE_URL = 'http://127.0.0.1:3000';

let passedCount = 0;
let failedCount = 0;
const results = [];

async function makeRequest(method, endpoint, body = null, headers = {}) {
  const url = `${BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers
    }
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const start = Date.now();
  const res = await fetch(url, options);
  const duration = Date.now() - start;
  let data = null;
  const text = await res.text();
  try {
    data = JSON.parse(text);
  } catch (e) {
    data = text;
  }

  return {
    status: res.status,
    headers: res.headers,
    body: data,
    duration
  };
}

async function testStep(name, fn) {
  try {
    const start = Date.now();
    await fn();
    const duration = Date.now() - start;
    console.log(`  [PASS] ${name} (${duration}ms)`);
    passedCount++;
    results.push({ name, status: 'PASSED', duration });
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(`         Error: ${err.message}`);
    failedCount++;
    results.push({ name, status: 'FAILED', error: err.message });
  }
}

async function runE2E() {
  console.log('===========================================================');
  console.log('       DAYFLOW AUTH MICROSERVICE — END-TO-END VERIFICATION  ');
  console.log('===========================================================');
  console.log(`Starting live server on port 3000...`);

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(3000, '127.0.0.1', resolve));
  console.log(`Server listening on ${BASE_URL}\n`);

  try {
    // 1. Health Checks
    console.log('--- 1. Health & Status Endpoints ---');
    await testStep('GET / returns UP status', async () => {
      const res = await makeRequest('GET', '/');
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.status, 'UP');
      assert.strictEqual(res.body.name, 'DAYFLOW Auth Microservice');
    });

    await testStep('GET /health returns health metadata', async () => {
      const res = await makeRequest('GET', '/health');
      assert.ok(res.status === 200 || res.status === 503);
      assert.strictEqual(res.body.service, 'auth-service');
      assert.ok(res.body.timestamp);
    });

    await testStep('GET /api/auth/health returns health metadata', async () => {
      const res = await makeRequest('GET', '/api/auth/health');
      assert.ok(res.status === 200 || res.status === 503);
      assert.strictEqual(res.body.service, 'auth-service');
    });

    // 2. User Registration
    console.log('\n--- 2. Registration Flows ---');
    mockDb.reset();

    await testStep('POST /api/auth/register (EMPLOYEE role)', async () => {
      const res = await makeRequest('POST', '/api/auth/register', {
        employeeId: 'EMP1001',
        email: 'alice@dayflow.com',
        password: 'Password@123',
        role: 'EMPLOYEE'
      });
      assert.strictEqual(res.status, 201);
      assert.strictEqual(res.body.success, true);
      assert.ok(res.body.token);
      assert.ok(res.body.refreshToken);
      assert.strictEqual(res.body.user.employeeId, 'EMP1001');
      assert.strictEqual(res.body.user.email, 'alice@dayflow.com');
      assert.strictEqual(res.body.user.role, 'EMPLOYEE');
      assert.strictEqual(res.body.user.passwordHash, undefined);
    });

    await testStep('POST /api/auth/register (HR role)', async () => {
      const res = await makeRequest('POST', '/api/auth/register', {
        employeeId: 'HR2001',
        email: 'bob.hr@dayflow.com',
        password: 'Password@123',
        role: 'HR'
      });
      assert.strictEqual(res.status, 201);
      assert.strictEqual(res.body.user.role, 'HR');
    });

    await testStep('POST /api/auth/register (ADMIN role)', async () => {
      const res = await makeRequest('POST', '/api/auth/register', {
        employeeId: 'ADM3001',
        email: 'carol.admin@dayflow.com',
        password: 'Password@123',
        role: 'ADMIN'
      });
      assert.strictEqual(res.status, 201);
      assert.strictEqual(res.body.user.role, 'ADMIN');
    });

    await testStep('POST /api/auth/register rejects duplicate email (409)', async () => {
      const res = await makeRequest('POST', '/api/auth/register', {
        employeeId: 'EMP1002',
        email: 'alice@dayflow.com',
        password: 'Password@123',
        role: 'EMPLOYEE'
      });
      assert.strictEqual(res.status, 409);
      assert.strictEqual(res.body.code, 'EMAIL_ALREADY_EXISTS');
    });

    await testStep('POST /api/auth/register rejects duplicate employeeId (409)', async () => {
      const res = await makeRequest('POST', '/api/auth/register', {
        employeeId: 'EMP1001',
        email: 'alice2@dayflow.com',
        password: 'Password@123',
        role: 'EMPLOYEE'
      });
      assert.strictEqual(res.status, 409);
      assert.strictEqual(res.body.code, 'EMPLOYEE_ALREADY_EXISTS');
    });

    await testStep('POST /api/auth/register rejects invalid role (400)', async () => {
      const res = await makeRequest('POST', '/api/auth/register', {
        employeeId: 'EMP1003',
        email: 'invalid.role@dayflow.com',
        password: 'Password@123',
        role: 'SUPERADMIN'
      });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.body.code, 'INVALID_ROLE');
    });

    await testStep('POST /api/auth/register rejects short password (400)', async () => {
      const res = await makeRequest('POST', '/api/auth/register', {
        employeeId: 'EMP1004',
        email: 'shortpass@dayflow.com',
        password: '123',
        role: 'EMPLOYEE'
      });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.body.code, 'VALIDATION_ERROR');
    });

    // 3. User Login
    console.log('\n--- 3. Login Flows ---');
    let empToken = '';
    let empRefreshToken = '';

    await testStep('POST /api/auth/login with valid credentials (200)', async () => {
      const res = await makeRequest('POST', '/api/auth/login', {
        email: 'alice@dayflow.com',
        password: 'Password@123'
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.success, true);
      assert.ok(res.body.token);
      assert.ok(res.body.refreshToken);
      assert.strictEqual(res.body.user.employeeId, 'EMP1001');
      assert.strictEqual(res.body.user.role, 'EMPLOYEE');
      empToken = res.body.token;
      empRefreshToken = res.body.refreshToken;
    });

    await testStep('POST /api/auth/login with wrong password (401)', async () => {
      const res = await makeRequest('POST', '/api/auth/login', {
        email: 'alice@dayflow.com',
        password: 'WrongPassword'
      });
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.body.code, 'INVALID_CREDENTIALS');
    });

    await testStep('POST /api/auth/login with non-existent user (401)', async () => {
      const res = await makeRequest('POST', '/api/auth/login', {
        email: 'nonexistent@dayflow.com',
        password: 'Password@123'
      });
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.body.code, 'INVALID_CREDENTIALS');
    });

    // 4. Current User Profile (/api/auth/me)
    console.log('\n--- 4. Authenticated Profile Flows (/api/auth/me) ---');

    await testStep('GET /api/auth/me with valid Bearer token (200)', async () => {
      const res = await makeRequest('GET', '/api/auth/me', null, {
        Authorization: `Bearer ${empToken}`
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.success, true);
      assert.strictEqual(res.body.user.employeeId, 'EMP1001');
      assert.strictEqual(res.body.user.email, 'alice@dayflow.com');
      assert.strictEqual(res.body.user.role, 'EMPLOYEE');
    });

    await testStep('GET /api/auth/me without token (401)', async () => {
      const res = await makeRequest('GET', '/api/auth/me');
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.body.code, 'UNAUTHORIZED');
    });

    await testStep('GET /api/auth/me with malformed token (401)', async () => {
      const res = await makeRequest('GET', '/api/auth/me', null, {
        Authorization: 'Bearer bad.token.here'
      });
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.body.code, 'INVALID_TOKEN');
    });

    // 5. Email Verification
    console.log('\n--- 5. Email Verification Flows ---');
    let vToken = '';

    await testStep('POST /api/auth/resend-verification generates new token (200)', async () => {
      const res = await makeRequest('POST', '/api/auth/resend-verification', {
        email: 'alice@dayflow.com'
      });
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.verificationToken);
      vToken = res.body.verificationToken;
    });

    await testStep('POST /api/auth/verify-email verifies email (200)', async () => {
      const res = await makeRequest('POST', '/api/auth/verify-email', {
        email: 'alice@dayflow.com',
        token: vToken
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.success, true);
      assert.strictEqual(res.body.user.emailVerified, true);
    });

    await testStep('POST /api/auth/resend-verification rejects already verified email (400)', async () => {
      const res = await makeRequest('POST', '/api/auth/resend-verification', {
        email: 'alice@dayflow.com'
      });
      assert.strictEqual(res.status, 400);
      assert.strictEqual(res.body.code, 'EMAIL_ALREADY_VERIFIED');
    });

    // 6. Refresh Token & Logout
    console.log('\n--- 6. Token Refresh & Logout Flows ---');
    let rotatedToken = '';

    await testStep('POST /api/auth/refresh with valid refreshToken (200)', async () => {
      const res = await makeRequest('POST', '/api/auth/refresh', {
        refreshToken: empRefreshToken
      });
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.token);
      assert.ok(res.body.refreshToken);
      rotatedToken = res.body.token;
    });

    await testStep('POST /api/auth/refresh with invalid token (401)', async () => {
      const res = await makeRequest('POST', '/api/auth/refresh', {
        refreshToken: 'invalid-token-string'
      });
      assert.strictEqual(res.status, 401);
      assert.strictEqual(res.body.code, 'INVALID_REFRESH_TOKEN');
    });

    await testStep('POST /api/auth/logout revokes session (200)', async () => {
      const res = await makeRequest('POST', '/api/auth/logout', null, {
        Authorization: `Bearer ${rotatedToken}`
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.body.success, true);
    });

    // 7. Legacy Compatibility Aliases
    console.log('\n--- 7. Legacy Compatibility Aliases ---');

    await testStep('POST /trotti/auth/signup registers legacy user (201)', async () => {
      const res = await makeRequest('POST', '/trotti/auth/signup', {
        username: 'legacy_emp',
        email: 'legacy.emp@dayflow.com',
        password: 'Password@123',
        isAdmin: 0
      });
      assert.strictEqual(res.status, 201);
      assert.strictEqual(res.body.user.email, 'legacy.emp@dayflow.com');
    });

    await testStep('POST /trotti/auth/signin logs in legacy user (200)', async () => {
      const res = await makeRequest('POST', '/trotti/auth/signin', {
        email: 'legacy.emp@dayflow.com',
        password: 'Password@123'
      });
      assert.strictEqual(res.status, 200);
      assert.ok(res.body.token);
    });

    await testStep('POST /api/users/signup and /api/users/signin aliases work', async () => {
      const sUp = await makeRequest('POST', '/api/users/signup', {
        employeeId: 'EMP_U1',
        email: 'usersignup@dayflow.com',
        password: 'Password@123'
      });
      assert.strictEqual(sUp.status, 201);

      const sIn = await makeRequest('POST', '/api/users/signin', {
        email: 'usersignup@dayflow.com',
        password: 'Password@123'
      });
      assert.strictEqual(sIn.status, 200);
      assert.ok(sIn.body.token);
    });

  } finally {
    server.close();
    console.log('\nServer shutdown cleanly.');
  }

  console.log('\n===========================================================');
  console.log(`   E2E EXECUTION SUMMARY: ${passedCount} PASSED, ${failedCount} FAILED`);
  console.log('===========================================================');

  if (failedCount > 0) {
    process.exit(1);
  }
}

runE2E().catch((err) => {
  console.error('Fatal E2E error:', err);
  process.exit(1);
});
