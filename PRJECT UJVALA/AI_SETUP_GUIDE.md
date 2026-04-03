# 🤖 AI Features Setup Guide

## **📋 Overview**
This guide helps you set up AI-powered features across all dashboards: Teacher Dashboard, HOD Dashboard, and Student App.

## **🔑 Step 1: Add API Keys to Backend Environment**

Add your AI API keys to the backend `.env` file:
```
d:\personal project files\PRJECT UJVALA\backend\.env
```

### **Add these lines:**
```bash
# AI/ML API Keys
OPENAI_API_KEY=your_openai_key_here
GEMINI_API_KEY=your_gemini_key_here
HUGGINGFACE_API_KEY=your_huggingface_key_here
GROQ_API_KEY=your_groq_key_here
```

### **Example:**
```bash
# DATABASE — Local PostgreSQL
DATABASE_URL="postgresql://postgres:6301145706@localhost:5432/smart_campus_db"

# JWT — Local development key
JWT_SECRET="local-dev-jwt-secret-key-change-in-production"

# PORT — Local backend port
PORT=3000

# AI/ML API Keys
OPENAI_API_KEY=sk-proj-AbCdEfGhIjKlMnOpQrStUvWxYz1234567890
GEMINI_API_KEY=AIzaSyAbCdEfGhIjKlMnOpQrStUvWxYz123456
HUGGINGFACE_API_KEY=hf_1234567890AbCdEfGhIjKlMnOpQrStUvWxYz
GROQ_API_KEY=gsk_1234567890AbCdEfGhIjKlMnOpQrStUvWxYz
```

## **🎯 Step 2: Get Free API Keys**

### **Recommended (Fastest & Free): Groq**
1. Go to: https://console.groq.com/keys
2. Sign up for free account
3. Copy your API key
4. Add to `.env` file as `GROQ_API_KEY`

### **Alternative Options:**
- **Google Gemini**: https://aistudio.google.com/app/apikey (Free, 15 req/min)
- **OpenAI**: https://platform.openai.com/api-keys ($5 free credit)
- **Hugging Face**: https://huggingface.co/settings/tokens (30,000 req/month)

## **🚀 Step 3: Restart Backend Server**

After adding API keys, restart the backend:
```bash
cd "d:\personal project files\PRJECT UJVALA\backend"
node server.js
```

## **📱 Step 4: Access AI Features**

### **Teacher Dashboard AI Features:**
**URL**: http://localhost:3001/performance

**Features:**
- **Student Performance Analysis**: AI insights on individual students
- **Automated Feedback**: Generate personalized student feedback
- **Academic Recommendations**: Study strategies and resources
- **Class Performance Summary**: Overall class insights

**How to Use:**
1. Go to Performance page
2. Click on any student name to view profile
3. Find "AI Insights" section
4. Choose: Analysis, Feedback, or Recommendations
5. Click "Generate" to get AI-powered insights

### **HOD Dashboard AI Features:**
**URL**: http://localhost:3001 (HOD Overview)

**Features:**
- **Department Analysis**: Strategic department insights
- **Faculty Performance**: Teaching effectiveness analysis
- **Academic Planning**: Semester planning recommendations

**How to Use:**
1. Login as HOD
2. Find "AI-Powered Department Analytics" section
3. Choose: Department, Faculty, or Planning
4. Click "Generate" to get strategic insights

### **Student App AI Features:**
**URL**: Mobile App - Academics Screen

**Features:**
- **Personalized Study Plans**: AI-generated study schedules
- **Career Guidance**: Career paths based on performance
- **Improvement Tips**: Personalized academic improvement advice

**How to Use:**
1. Open mobile app
2. Go to Academics screen
3. Find "AI Learning Assistant" section
4. Choose: Study Plan, Career Guidance, or Improvement Tips
5. Click "Generate" to get personalized AI insights

## **🔧 Step 5: Troubleshooting**

### **Common Issues:**

#### **1. "Unable to connect to AI service"**
- **Solution**: Check backend server is running
- **Command**: `cd "d:\personal project files\PRJECT UJVALA\backend" && node server.js`

#### **2. "API Key Invalid"**
- **Solution**: Verify API key is correct in `.env` file
- **Check**: No extra spaces, correct key format

#### **3. "AI taking too long to respond"**
- **Solution**: Use Groq API (fastest)
- **Alternative**: Check internet connection

#### **4. "AI features not showing"**
- **Solution**: Refresh the page after backend restart
- **Check**: Browser console for errors

## **📊 AI Features Summary**

### **Backend API Endpoints:**
```
Teacher AI:
POST /api/teacher/ai/analyze-student/:id
POST /api/teacher/ai/generate-feedback/:id
POST /api/teacher/ai/recommendations/:id
POST /api/teacher/ai/class-summary

HOD AI:
POST /api/hod/ai/department-analysis
POST /api/hod/ai/faculty-insights
POST /api/hod/ai/academic-planning

Student AI:
POST /api/academic/ai/study-plan/:id
POST /api/academic/ai/career-guidance/:id
POST /api/academic/ai/improvement-tips/:id
```

### **Frontend Components:**
- **AIInsights.tsx**: Teacher dashboard AI component
- **HODAIAnalytics.tsx**: HOD dashboard AI component
- **AI Learning Assistant**: Student app AI section

## **🎉 Success!**

Once setup is complete, you'll have:
- ✅ **AI-powered student analysis**
- ✅ **Automated feedback generation**
- ✅ **Personalized study plans**
- ✅ **Career guidance**
- ✅ **Department insights**
- ✅ **Academic recommendations**

**All AI features work across Teacher Dashboard, HOD Dashboard, and Student App!**

## **💡 Pro Tips:**

1. **Use Groq API** for fastest responses
2. **Generate multiple times** for different insights
3. **Combine AI insights** with your expertise
4. **Regular updates** keep recommendations fresh

**Your smart campus system is now AI-powered! 🚀**
