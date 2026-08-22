const bcrypt = require('bcrypt');
const User = require('../models/user');
const config = require('./index');

/**
 * Seed Default Admin User if no Admin exists
 */
const seedAdminUser = async () => {
  try {
    if (!config.seedAdmin) {
      return;
    }

    const adminCount = await User.countDocuments({ role: 'ADMIN' });
    if (adminCount === 0) {
      const passwordHash = await bcrypt.hash(config.adminSeed.password, 10);
      
      const admin = await User.create({
        employeeId: config.adminSeed.employeeId,
        email: config.adminSeed.email.toLowerCase().trim(),
        passwordHash,
        role: 'ADMIN',
        status: 'ACTIVE',
        emailVerified: true,
        username: 'admin'
      });

      console.log(`[Seed] Initial Admin user seeded: ${admin.email} (Employee ID: ${admin.employeeId})`);
    }
  } catch (error) {
    console.warn('[Seed] Warning: Could not seed admin user:', error.message);
  }
};

module.exports = { seedAdminUser };
