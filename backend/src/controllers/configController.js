const env = require('../config/env');

function getPublicConfig(_req, res) {
  return res.json({
    success: true,
    data: {
      storeName: env.storeName,
      whatsappNumber: env.whatsappNumber,
      currency: 'INR',
      currencySymbol: '₹',
    },
  });
}

module.exports = { getPublicConfig };
