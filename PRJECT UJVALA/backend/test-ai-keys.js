const aiService = require('./services/aiService');

async function testAIAPIs() {
    console.log('🔍 Testing AI API Keys...\n');
    
    // Test with a simple prompt
    const testPrompt = "Respond with 'AI is working!' if you can see this message.";
    
    try {
        console.log('📡 Testing AI Service...');
        const response = await aiService.callAI(testPrompt);
        
        if (response) {
            console.log('✅ AI Service is Working!');
            console.log('🤖 AI Response:', response);
            console.log('\n🎉 Your AI API keys are properly configured!');
            
            // Check which API is being used
            if (process.env.GROQ_API_KEY) {
                console.log('🚀 Using: Groq API (Fastest)');
            } else if (process.env.GEMINI_API_KEY) {
                console.log('🌟 Using: Gemini API');
            } else if (process.env.OPENAI_API_KEY) {
                console.log('💡 Using: OpenAI API');
            } else if (process.env.HUGGINGFACE_API_KEY) {
                console.log('🤗 Using: Hugging Face API');
            }
        } else {
            console.log('❌ AI Service Failed - No Response');
            console.log('\n🔧 Troubleshooting:');
            console.log('1. Check if API keys are in backend/.env file');
            console.log('2. Verify API keys are valid');
            console.log('3. Check internet connection');
            console.log('4. Restart backend server');
        }
    } catch (error) {
        console.error('💥 Error testing AI:', error.message);
        console.log('\n🔧 Common Solutions:');
        console.log('- Add API keys to backend/.env (not teacher-dashbaord/.env)');
        console.log('- Use Groq API for fastest free tier');
        console.log('- Check API key format (no extra spaces)');
    }
}

// Check environment variables
console.log('🔍 Checking Environment Variables:\n');
console.log('Backend API Keys Status:');
console.log('OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '✅ Set' : '❌ Missing');
console.log('GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? '✅ Set' : '❌ Missing');
console.log('GROQ_API_KEY:', process.env.GROQ_API_KEY ? '✅ Set' : '❌ Missing');
console.log('HUGGINGFACE_API_KEY:', process.env.HUGGINGFACE_API_KEY ? '✅ Set' : '❌ Missing');

console.log('\n' + '='.repeat(50));
testAIAPIs();
