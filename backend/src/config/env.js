const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const env = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'dev_secret_change_me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@kavyafancy.com',
  adminPassword: process.env.ADMIN_PASSWORD || 'KavyaAdmin@123',
  adminName: process.env.ADMIN_NAME || 'Kavya Boutique Admin',
  storeName: process.env.STORE_NAME || 'Kavya Fancy Store',
  whatsappNumber: process.env.WHATSAPP_NUMBER || '919876543210',
  uploadDir: path.resolve(__dirname, '../../', process.env.UPLOAD_DIR || 'uploads'),
  dataDir: path.resolve(__dirname, '../data'),
};

module.exports = env;
