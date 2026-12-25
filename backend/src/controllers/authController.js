const jwt = require('jsonwebtoken');
const env = require('../config/env');
const adminRepository = require('../repositories/adminRepository');

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const admin = await adminRepository.findByEmail(email);
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await adminRepository.verifyPassword(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const safeAdmin = adminRepository.sanitize(admin);
    const token = jwt.sign(
      { id: safeAdmin.id, email: safeAdmin.email, role: safeAdmin.role },
      env.jwtSecret,
      { expiresIn: env.jwtExpiresIn }
    );

    return res.json({
      success: true,
      message: 'Login successful.',
      data: {
        token,
        admin: safeAdmin,
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function getMe(req, res) {
  return res.json({
    success: true,
    data: {
      admin: req.admin,
    },
  });
}

async function logout(_req, res) {
  return res.json({
    success: true,
    message: 'Logged out successfully.',
  });
}

module.exports = { login, getMe, logout };
