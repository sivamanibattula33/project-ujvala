const { PrismaClient } = require('@prisma/client');

require('dotenv').config();

// Prevent multiple instances of Prisma Client in development
let prisma;

if (!global.prisma) {
    global.prisma = new PrismaClient();
}
prisma = global.prisma;

module.exports = prisma;
