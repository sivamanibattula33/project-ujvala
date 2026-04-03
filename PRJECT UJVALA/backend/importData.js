const fs = require('fs');
const csv = require('csv-parser');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const path = require('path');
const bcrypt = require('bcrypt');

const csvPath = path.join(__dirname, '../resources/24 Batch Profile Data - Sheet1.csv');

async function importData() {
    return new Promise((resolve, reject) => {
        const results = [];

        const defaultPassword = process.env.DEFAULT_STUDENT_PASSWORD;
        if (!defaultPassword) {
            return reject(new Error('DEFAULT_STUDENT_PASSWORD env var is required for importData.js'));
        }

        const defaultPasswordHashPromise = bcrypt.hash(defaultPassword, 10);

        fs.createReadStream(csvPath)
            .pipe(csv({ skipLines: 1 }))
            .on('data', (data) => results.push(data))
            .on('end', async () => {
                console.log(`Found ${results.length} rows. Starting import...`);
                let successCount = 0;
                let errorCount = 0;
                const defaultPasswordHash = await defaultPasswordHashPromise;

                // Clear existing student data before re-importing CSV
                await prisma.score.deleteMany();
                await prisma.academicProfile.deleteMany();
                await prisma.codingProfile.deleteMany();
                await prisma.attendance.deleteMany();
                await prisma.serviceRequest.deleteMany();
                await prisma.student.deleteMany();
                console.log('✓ Cleared existing student data');
                
                for (const row of results) {
                    const rollNumber = row['Roll.No'];
                    const name = row['Student Name'];
                    const hackerRankUrl = row['Hacker Rank Profile url'] || null;
                    const leetCodeUrl = row['Leet code Profile url'] || null;
                    const githubUrl = row['Column 6'] || null; // Column 6 contains GitHub URLs
                    const codeChefUrl = row['Codechef Profile url'] || null;

                    if (!rollNumber) {
                        console.log('Skipping empty row without rollNumber.');
                        continue;
                    }

                    try {
                        const student = await prisma.student.upsert({
                            where: { rollNumber: rollNumber },
                            update: { name },
                            create: {
                                rollNumber,
                                name,
                                passwordHash: defaultPasswordHash
                            }
                        });

                        await prisma.codingProfile.upsert({
                            where: { studentId: student.id },
                            update: {
                                hackerRankUrl,
                                leetCodeUrl,
                                githubUrl,
                                codeChefUrl
                            },
                            create: {
                                studentId: student.id,
                                hackerRankUrl,
                                leetCodeUrl,
                                githubUrl,
                                codeChefUrl
                            }
                        });
                        console.log(`[+] Imported profile for ${rollNumber}`);
                        successCount++;
                    } catch (err) {
                        console.error(`[-] Error importing ${rollNumber}:`, err.message);
                        errorCount++;
                    }
                }
                console.log(`\nImport complete. Success: ${successCount}, Errors: ${errorCount}`);
                resolve();
            })
            .on('error', (err) => {
                reject(err);
            });
    });
}

importData()
    .then(() => {
        return prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
