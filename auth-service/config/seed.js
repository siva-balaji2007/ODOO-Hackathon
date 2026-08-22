const bcrypt = require('bcrypt');
const User = require('../models/user');
const config = require('./index');

/**
 * Seed Default Admin User if not present
 */
const seedAdminUser = async () => {
  try {
    if (!config.seedAdmin) {
      return;
    }

    const adminEmail = (config.adminSeed.email || 'sivabalajij4@gmail.com').toLowerCase().trim();
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(config.adminSeed.password || '123456789', 10);
      
      const admin = await User.create({
        employeeId: config.adminSeed.employeeId || 'ADM001',
        email: adminEmail,
        passwordHash,
        role: 'ADMIN',
        status: 'ACTIVE',
        emailVerified: true,
        username: 'sivabalaji'
      });

      console.log(`[Seed] Initial Admin user seeded successfully: ${admin.email} (Employee ID: ${admin.employeeId})`);
    } else {
      console.log(`[Seed] Default Admin user already present: ${existingAdmin.email}`);
    }
  } catch (error) {
    console.warn('[Seed] Warning: Could not seed admin user:', error.message);
  }
};

module.exports = { seedAdminUser };
