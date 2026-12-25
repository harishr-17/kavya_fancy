const bcrypt = require('bcryptjs');
const env = require('../config/env');

// In-memory mock admin account seeded from environment variables.
// Replace this repository with a MongoDB User/Admin model in Phase 2.
let cachedAdmin = null;

function getSeedAdmin() {
  if (!cachedAdmin) {
    cachedAdmin = {
      id: 'admin_001',
      name: env.adminName,
      email: env.adminEmail.toLowerCase(),
      passwordHash: bcrypt.hashSync(env.adminPassword, 10),
      role: 'admin',
    };
  }
  return cachedAdmin;
}

const adminRepository = {
  async findByEmail(email) {
    const admin = getSeedAdmin();
    if (admin.email === String(email).toLowerCase().trim()) {
      return admin;
    }
    return null;
  },

  async findById(id) {
    const admin = getSeedAdmin();
    return admin.id === id ? admin : null;
  },

  async verifyPassword(plain, hash) {
    return bcrypt.compare(plain, hash);
  },

  sanitize(admin) {
    return {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    };
  },
};

module.exports = adminRepository;
