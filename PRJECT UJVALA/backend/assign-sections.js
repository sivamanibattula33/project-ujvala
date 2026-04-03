const prisma = require('./db');

async function assignStudentSections() {
    try {
        console.log('🔄 Starting student section assignment...');
        
        // Get all students
        const allStudents = await prisma.student.findMany({
            select: {
                id: true,
                rollNumber: true,
                name: true,
                section: true
            },
            orderBy: { rollNumber: 'asc' }
        });
        
        console.log(`👥 Found ${allStudents.length} students`);
        
        let sectionA = 0;
        let sectionB = 0;
        let sectionC = 0;
        
        const updates = [];
        
        for (const student of allStudents) {
            let newSection;
            const rollNumber = student.rollNumber.toUpperCase();
            
            // Extract numeric part from roll number
            const rollMatch = rollNumber.match(/(\d+)/);
            const rollNum = rollMatch ? parseInt(rollMatch[1]) : 0;
            
            // Assign sections based on roll number ranges
            if (rollNum >= 1 && rollNum <= 72) {
                newSection = 'A';
                sectionA++;
            } else if (rollNum >= 73 && rollNum <= 144) {
                newSection = 'B';
                sectionB++;
            } else if (rollNum >= 145 && rollNum <= 216) {
                newSection = 'C';
                sectionC++;
            } else {
                // For any other roll numbers, assign based on modulo
                const index = allStudents.indexOf(student);
                if (index % 3 === 0) {
                    newSection = 'A';
                    sectionA++;
                } else if (index % 3 === 1) {
                    newSection = 'B';
                    sectionB++;
                } else {
                    newSection = 'C';
                    sectionC++;
                }
            }
            
            // Only update if section has changed
            if (student.section !== newSection) {
                updates.push({
                    id: student.id,
                    rollNumber: student.rollNumber,
                    name: student.name,
                    oldSection: student.section,
                    newSection
                });
                
                await prisma.student.update({
                    where: { id: student.id },
                    data: { section: newSection }
                });
                
                console.log(`✅ Updated: ${student.name} (${student.rollNumber}) - ${student.section || 'None'} → ${newSection}`);
            }
        }
        
        console.log('\n📊 Section Assignment Summary:');
        console.log(`Section A: ${sectionA} students`);
        console.log(`Section B: ${sectionB} students`);
        console.log(`Section C: ${sectionC} students`);
        console.log(`Total Updated: ${updates.length} students`);
        
        return {
            success: true,
            totalStudents: allStudents.length,
            sectionA,
            sectionB,
            sectionC,
            updated: updates.length
        };
        
    } catch (error) {
        console.error('❌ Error assigning sections:', error);
        return { success: false, error: error.message };
    }
}

// Run the function
if (require.main === module) {
    assignStudentSections()
        .then(result => {
            console.log('🎉 Section assignment completed:', result);
            process.exit(0);
        })
        .catch(error => {
            console.error('💥 Fatal error:', error);
            process.exit(1);
        });
}

module.exports = { assignStudentSections };
