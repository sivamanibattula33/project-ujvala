const crypto = require('crypto');

// Use a stable env secret when provided. Otherwise generate one for this process
// so local development works without extra configuration.
const jwtSecret = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');

module.exports = jwtSecret;

