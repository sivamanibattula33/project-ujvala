const prisma = require('./db');

function toLocalISODate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}

async function markAutomaticAbsences() {
    try {
        console.log('🔄 Starting automatic absence marking...');
        
        const now = new Date();
        const currentHour = now.getHours();
        const today = toLocalISODate(now);
        
        // Only run after 12 PM (noon)
        if (currentHour < 12) {
            console.log('⏰ Before 12 PM, skipping automatic absence marking');
            return { success: false, message: 'Before 12 PM' };
        }
        
        console.log(`📅 Processing attendance for date: ${today}`);
        
        // Get all students
        const allStudents = await prisma.student.findMany({
            select: {
                id: true,
                rollNumber: true,
                name: true,
                section: true
            }
        });
        
        console.log(`👥 Found ${allStudents.length} students`);
        
        let markedAbsent = 0;
        let alreadyMarked = 0;
        
        for (const student of allStudents) {
            // Check if student already has attendance for today
            const existingAttendance = await prisma.attendance.findFirst({
                where: {
                    studentId: student.id,
                    date: new Date(today)
                }
            });
            
            if (existingAttendance) {
                alreadyMarked++;
                continue;
            }
            
            // Mark as absent if no record exists
            await prisma.attendance.create({
                data: {
                    studentId: student.id,
                    date: new Date(today),
                    status: 'ABSENT',
                    markedBy: 'SYSTEM_AUTO',
                    markedAt: new Date()
                }
            });
            
            markedAbsent++;
            console.log(`✅ Marked absent: ${student.name} (${student.rollNumber})`);
        }
        
        console.log(`📊 Summary: ${markedAbsent} marked absent, ${alreadyMarked} already marked`);
        
        return {
            success: true,
            date: today,
            totalStudents: allStudents.length,
            markedAbsent,
            alreadyMarked
        };
        
    } catch (error) {
        console.error('❌ Error in automatic absence marking:', error);
        return { success: false, error: error.message };
    }
}

// Run the function
if (require.main === module) {
    markAutomaticAbsences()
        .then(result => {
            console.log('🎉 Automatic absence marking completed:', result);
            process.exit(0);
        })
        .catch(error => {
            console.error('💥 Fatal error:', error);
            process.exit(1);
        });
}

module.exports = { markAutomaticAbsences };
