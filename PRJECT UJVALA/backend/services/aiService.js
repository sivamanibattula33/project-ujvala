const axios = require('axios');

class AIService {
    constructor() {
        this.openaiKey = process.env.OPENAI_API_KEY;
        this.geminiKey = process.env.GEMINI_API_KEY;
        this.groqKey = process.env.GROQ_API_KEY;
        this.huggingfaceKey = process.env.HUGGINGFACE_API_KEY;
    }

    // Student Performance Analysis
    async analyzeStudentPerformance(studentData) {
        try {
            const prompt = `
            Analyze this student's performance and provide detailed insights:
            
            Student Data:
            - Name: ${studentData.name}
            - Roll Number: ${studentData.rollNumber}
            - Section: ${studentData.section}
            - CGPA: ${studentData.cgpa}
            - Mid-term: ${studentData.midTerm}
            - Internal: ${studentData.internal}
            - Assignment: ${studentData.assignment}
            - Total Progress: ${studentData.totalProgress}%
            - Status: ${studentData.status}
            
            Please provide:
            1. Performance analysis (strengths and areas for improvement)
            2. Specific recommendations for academic improvement
            3. Risk assessment and intervention suggestions
            4. Study plan recommendations
            
            Keep response concise and actionable for teachers.
            `;

            return await this.callAI(prompt);
        } catch (error) {
            console.error('Error analyzing student performance:', error);
            return null;
        }
    }

    // Generate Student Feedback
    async generateStudentFeedback(studentData, assessmentType) {
        try {
            const prompt = `
            Generate personalized feedback for this student:
            
            Student: ${studentData.name} (${studentData.rollNumber})
            Assessment Type: ${assessmentType}
            Performance: ${studentData.midTerm}/100 (Mid-term), ${studentData.internal}/100 (Internal), ${studentData.assignment}/100 (Assignment)
            
            Provide constructive feedback that:
            1. Acknowledges their achievements
            2. Identifies specific areas for improvement
            3. Gives actionable next steps
            4. Maintains encouraging tone
            
            Keep it under 150 words and suitable for a teacher to share.
            `;

            return await this.callAI(prompt);
        } catch (error) {
            console.error('Error generating feedback:', error);
            return null;
        }
    }

    // Academic Recommendations
    async getAcademicRecommendations(studentData) {
        try {
            const prompt = `
            Based on this student's academic profile, provide personalized recommendations:
            
            Student Profile:
            - CGPA: ${studentData.cgpa}
            - Progress: ${studentData.totalProgress}%
            - Status: ${studentData.status}
            - Section: ${studentData.section}
            
            Recommend:
            1. Study strategies based on their performance level
            2. Resources (books, online materials, tutorials)
            3. Time management techniques
            4. Subject-specific improvement areas
            
            Format as bullet points with clear, actionable advice.
            `;

            return await this.callAI(prompt);
        } catch (error) {
            console.error('Error getting recommendations:', error);
            return null;
        }
    }

    // Class Performance Summary
    async generateClassPerformanceSummary(classData) {
        try {
            const prompt = `
            Analyze this class performance data and provide insights for the teacher:
            
            Class Statistics:
            - Total Students: ${classData.totalStudents}
            - Average CGPA: ${classData.avgCgpa}
            - Attendance Rate: ${classData.attendanceRate}%
            - At Risk Students: ${classData.atRiskCount}
            - Top Performers: ${classData.topPerformers}
            
            Provide:
            1. Overall class performance assessment
            2. Teaching strategy recommendations
            3. Students needing attention
            4. Class improvement suggestions
            
            Keep response focused on actionable teaching insights.
            `;

            return await this.callAI(prompt);
        } catch (error) {
            console.error('Error generating class summary:', error);
            return null;
        }
    }

    // Main AI Call Function
    async callAI(prompt) {
        // Try Groq first (fastest and free)
        if (this.groqKey) {
            try {
                const response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
                    model: 'llama3-70b-8192',
                    messages: [{ role: 'user', content: prompt }],
                    max_tokens: 500,
                    temperature: 0.7
                }, {
                    headers: {
                        'Authorization': `Bearer ${this.groqKey}`,
                        'Content-Type': 'application/json'
                    }
                });
                return response.data.choices[0].message.content;
            } catch (error) {
                console.log('Groq API failed, trying Gemini...');
            }
        }

        // Try Gemini as backup
        if (this.geminiKey) {
            try {
                const response = await axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.geminiKey}`, {
                    contents: [{ parts: [{ text: prompt }] }]
                });
                return response.data.candidates[0].content.parts[0].text;
            } catch (error) {
                console.log('Gemini API failed, trying OpenAI...');
            }
        }

        // Try OpenAI as final backup
        if (this.openaiKey) {
            try {
                const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                    model: 'gpt-3.5-turbo',
                    messages: [{ role: 'user', content: prompt }],
                    max_tokens: 500,
                    temperature: 0.7
                }, {
                    headers: {
                        'Authorization': `Bearer ${this.openaiKey}`,
                        'Content-Type': 'application/json'
                    }
                });
                return response.data.choices[0].message.content;
            } catch (error) {
                console.error('All AI APIs failed');
                return null;
            }
        }

        return null;
    }
}

module.exports = new AIService();
