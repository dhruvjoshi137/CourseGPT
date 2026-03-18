# CourseGPT - Complete Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm installed
- OpenAI API Key (optional - app works with mock data)

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Configure Environment Variables

**Backend (.env):**
Create/edit `backend/.env`:
```env
PORT=5000
OPENAI_API_KEY=your_api_key_here  # Optional, app works without it
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

**Frontend (.env.local):**
Already configured at `frontend/.env.local`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start the Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
✅ Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend runs on `http://localhost:5173`

### Step 4: Access the Application

Open browser and go to: **http://localhost:5173**

---

## 📁 Project Structure

```
CourseGPT/
├── backend/
│   ├── controllers/
│   │   └── roadmapController.js     # API logic
│   ├── routes/
│   │   └── roadmapRoutes.js         # API routes
│   ├── utils/
│   │   └── aiService.js             # AI integration & mock data
│   ├── server.js                    # Express server
│   ├── package.json
│   ├── .env                         # Environment config
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── components/
│   │   │   ├── RoadmapForm.jsx      # Input form
│   │   │   ├── RoadmapPhase.jsx     # Phase card
│   │   │   ├── CourseCard.jsx       # Course recommendation
│   │   │   ├── ResourcesSection.jsx # Resources display
│   │   │   ├── NextStepsSection.jsx # Next steps
│   │   │   └── Header.jsx           # Navigation header
│   │   ├── pages/
│   │   │   ├── HomePage.jsx         # Landing page
│   │   │   └── ResultsPage.jsx      # Results display
│   │   ├── services/
│   │   │   └── api.js               # API client
│   │   ├── App.jsx                  # Main component
│   │   ├── main.jsx                 # React entry
│   │   └── index.css                # Tailwind styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .env.local                   # Frontend config
│   └── .gitignore
│
├── README.md                        # Main documentation
└── SETUP.md                         # This file
```

---

## 🔌 API Endpoints

### 1. Generate Roadmap
**POST** `/api/roadmap`

**Request:**
```json
{
  "goal": "Web Developer",
  "skillLevel": "Beginner",
  "language": "English"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Web Development Learning Path",
    "duration": "6-8 months",
    "roadmap": [...],
    "courses": [...],
    "resources": {...},
    "nextSteps": [...]
  }
}
```

### 2. Get Career Goals
**GET** `/api/goals`

Returns list of available career paths

### 3. Get Sample Response
**GET** `/api/sample`

Returns example roadmap for testing

### 4. Health Check
**GET** `/health`

Returns server status

---

## 🎯 Features Explained

### Input Form
- **Career Goal**: Select from 50+ career paths
- **Skill Level**: Beginner, Intermediate, or Advanced
- **Language**: English or Hindi

### AI-Generated Output
✅ **Roadmap** - Phase-by-phase learning progression  
✅ **Courses** - Curated course recommendations (Udemy, Coursera, FreeCodeCamp)  
✅ **Resources** - Free (YouTube) and Paid resources  
✅ **Next Steps** - Actionable guidance for continuation  

### UI Features
✅ Responsive design (mobile, tablet, desktop)  
✅ Beautiful gradient design with glassmorphism  
✅ Loading states and error handling  
✅ Copy & Download roadmap as JSON  
✅ Bilingual support (English & Hindi)  

---

## 🤖 AI Integration

### Using OpenAI API
If you have an OpenAI API key:

1. Add your key to `backend/.env`:
```env
OPENAI_API_KEY=sk-your_actual_key_here
```

2. The app will use GPT-3.5-turbo for real AI-generated roadmaps

### Mock Data (Default)
Without API key, the app uses pre-configured mock data:
- Web Developer (all levels)
- AI Engineer (Beginner)
- Data Scientist (Beginner)
- 50+ more careers with bilingual support

---

## 🧪 Testing

### Test API Endpoints
```bash
# Health check
curl http://localhost:5000/health

# Get sample response
curl http://localhost:5000/api/sample

# Get career goals
curl http://localhost:5000/api/goals

# Generate roadmap
curl -X POST http://localhost:5000/api/roadmap \
  -H "Content-Type: application/json" \
  -d '{
    "goal": "Web Developer",
    "skillLevel": "Beginner",
    "language": "English"
  }'
```

### Test Frontend
1. Open http://localhost:5173
2. Click "Start Learning Now"
3. Select options and click "Generate Roadmap"
4. View results and test download/copy features

---

## ⚙️ Configuration

### Backend Config
| Variable | Default | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| OPENAI_API_KEY | (empty) | OpenAI API key |
| NODE_ENV | development | Environment |
| CORS_ORIGIN | http://localhost:5173 | Frontend URL |

### Frontend Config
| Variable | Default | Description |
|----------|---------|-------------|
| VITE_API_URL | http://localhost:5000/api | Backend API URL |

---

## 🐛 Troubleshooting

### Backend not starting
```bash
# Check if port 5000 is in use
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill process or use different port
```

### Frontend not loading
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### API connection issues
```bash
# Verify backend is running
curl http://localhost:5000/health

# Check CORS origin in backend/.env
# Should match frontend URL
```

### PostCSS/Tailwind errors
```bash
# Update config format to ES module syntax
# postcss.config.js and tailwind.config.js should use export default
```

---

## 📦 Build for Production

### Frontend Build
```bash
cd frontend
npm run build
# Creates optimized build in dist/
```

### Deploy
The app can be deployed to:
- **Frontend**: Vercel, Netlify, GitHub Pages
- **Backend**: Heroku, Railway, AWS, Azure, DigitalOcean

---

## 📝 Sample Career Paths

1. **Web Developer** - Full-stack development
2. **AI Engineer** - Machine learning & AI
3. **Data Scientist** - Data analysis & visualization
4. **Mobile Developer** - iOS/Android development
5. **DevOps Engineer** - Infrastructure & deployment
6. **Cloud Architect** - Cloud solutions design
7. **Full Stack Developer** - Frontend + Backend
8. **Machine Learning Engineer** - Advanced ML

---

## 🌍 Supported Languages

- 🇬🇧 **English** - Full English roadmaps
- 🇮🇳 **Hindi** - हिंदी roadmaps

---

## 📄 License

MIT - Open source project

---

## ✨ Features Checklist

- ✅ React + Tailwind CSS frontend
- ✅ Node.js + Express backend
- ✅ OpenAI API integration (with mock fallback)
- ✅ Responsive design
- ✅ Bilingual support
- ✅ Error handling
- ✅ Loading states
- ✅ Copy & Download functionality
- ✅ Multiple career paths
- ✅ Curated course recommendations
- ✅ Free & paid resources
- ✅ Sample API responses
- ✅ Environment configuration
- ✅ Clean code architecture

---

## 🚀 Next Steps

1. Customize mock data in `backend/utils/aiService.js`
2. Add MongoDB for saving user histories
3. Implement user authentication
4. Add more career paths
5. Create mobile app version
6. Deploy to production servers

---

**Happy Learning! 📚✨**
