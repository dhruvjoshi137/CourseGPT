# CourseGPT - AI-Powered Learning Path Recommendation

CourseGPT is an intelligent web application that recommends personalized learning paths and courses based on your career goals, skill level, and language preference.

## Features

✅ **Smart Recommendations** - AI-powered learning paths based on career goals  
✅ **Multi-level Support** - Beginner, Intermediate, Advanced learning tracks  
✅ **Bilingual** - English and Hindi support  
✅ **Comprehensive Roadmaps** - Step-by-step learning progression  
✅ **Resource Links** - Free (YouTube) and paid (Udemy/Coursera) resources  
✅ **Responsive UI** - Works on desktop and mobile devices  
✅ **Next Steps** - "What to study next" guidance  

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, Axios
- **Backend**: Node.js, Express.js
- **AI**: OpenAI API (with mock fallback)
- **Database**: MongoDB (optional for saving history)

## Project Structure

```
CourseGPT/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   ├── .env
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js 16+ and npm
- OpenAI API Key (optional - app works with mock data)

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
OPENAI_API_KEY=your_api_key_here
NODE_ENV=development
```

Start backend:
```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Usage

1. Open http://localhost:5173 in your browser
2. Select career goal, skill level, and language
3. Click "Generate Roadmap"
4. View personalized learning path with resources
5. Explore "Next Steps" section for additional guidance

## API Endpoints

### POST /api/roadmap
Generate learning roadmap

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
    "roadmap": [...],
    "courses": [...],
    "resources": {...},
    "nextSteps": [...]
  }
}
```

## Sample Response

```json
{
  "success": true,
  "data": {
    "title": "Web Development Learning Path",
    "duration": "6-8 months",
    "roadmap": [
      {
        "phase": 1,
        "title": "HTML & CSS Fundamentals",
        "duration": "4 weeks",
        "topics": ["HTML basics", "CSS styling", "Responsive design"]
      },
      {
        "phase": 2,
        "title": "JavaScript Essentials",
        "duration": "6 weeks",
        "topics": ["JS fundamentals", "DOM manipulation", "Async programming"]
      }
    ],
    "courses": [
      {
        "title": "The Complete JavaScript Course",
        "platform": "Udemy",
        "price": "paid",
        "rating": 4.8,
        "url": "https://www.udemy.com/course/..."
      }
    ],
    "resources": {
      "youtube": ["Traversy Media", "FreeCodeCamp"],
      "documentation": ["MDN Web Docs", "W3Schools"]
    },
    "nextSteps": [
      "Master HTML structure",
      "Learn CSS Grid and Flexbox",
      "Practice JavaScript projects"
    ]
  }
}
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `OPENAI_API_KEY` - Your OpenAI API key
- `NODE_ENV` - Environment (development/production)

### Frontend (.env.local)
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000)

## Error Handling

- Network errors handled with user-friendly messages
- API failures fallback to mock data
- Input validation on form submission
- Loading states and error boundaries

## Running the Application

### Development Mode

Terminal 1 (Backend):
```bash
cd backend
npm start
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

### Production Build

Frontend:
```bash
cd frontend
npm run build
```

## Features Included

- ✅ Input form with validation
- ✅ AI-powered roadmap generation
- ✅ Responsive dashboard UI
- ✅ Resource recommendations
- ✅ Bilingual support
- ✅ Error handling
- ✅ Loading states
- ✅ Mock fallback for demo
- ✅ Clean code architecture
- ✅ Environment configuration

## License

MIT
