# CourseGPT API Documentation

## Overview
Complete REST API for AI-powered learning path recommendations.

---

## Base URL
```
http://localhost:5000/api
```

---

## Endpoints

### 1. Generate Learning Roadmap

**Endpoint:** `POST /api/roadmap`

**Description:** Generates a personalized learning roadmap based on career goal, skill level, and language preference.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "goal": "Web Developer",
  "skillLevel": "Beginner",
  "language": "English"
}
```

**Parameters:**

| Parameter | Type | Required | Description | Options |
|-----------|------|----------|-------------|---------|
| goal | string | Yes | Career goal | Any career path (e.g., "Web Developer", "AI Engineer", "Data Scientist") |
| skillLevel | string | Yes | Current skill level | "Beginner", "Intermediate", "Advanced" |
| language | string | Yes | Language preference | "English", "Hindi" |

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "title": "Web Development Learning Path",
    "duration": "6-8 months",
    "description": "Complete roadmap to become a web developer from scratch",
    "roadmap": [
      {
        "phase": 1,
        "title": "HTML & CSS Fundamentals",
        "duration": "4 weeks",
        "description": "Learn the building blocks of web pages",
        "topics": [
          "HTML structure and semantics",
          "CSS styling and positioning",
          "Responsive design principles",
          "Flexbox and Grid layouts"
        ]
      },
      {
        "phase": 2,
        "title": "JavaScript Essentials",
        "duration": "6 weeks",
        "description": "Master JavaScript programming basics",
        "topics": [
          "Variables and data types",
          "Functions and scope",
          "DOM manipulation",
          "Event handling",
          "ES6+ features"
        ]
      }
    ],
    "courses": [
      {
        "id": 1,
        "title": "The Complete JavaScript Course 2024",
        "platform": "Udemy",
        "type": "paid",
        "rating": 4.8,
        "students": 1500000,
        "price": "$14.99",
        "url": "https://www.udemy.com/course/...",
        "duration": "69 hours"
      }
    ],
    "resources": {
      "free": [
        {
          "platform": "YouTube",
          "channels": [
            {
              "name": "Traversy Media",
              "url": "https://www.youtube.com/c/TraversyMedia",
              "content": "Web development tutorials"
            }
          ]
        }
      ],
      "paid": [
        {
          "platform": "Udemy",
          "courses": ["JavaScript", "React", "Node.js"],
          "avgPrice": "$14.99"
        }
      ]
    },
    "nextSteps": [
      "Complete HTML & CSS basics with small projects",
      "Build 3-5 vanilla JavaScript projects",
      "Learn React and build 2-3 React applications"
    ],
    "timeline": {}
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Missing required fields: goal, skillLevel, language"
}
```

**Response (Error - 500):**
```json
{
  "success": false,
  "message": "Error generating roadmap",
  "error": "Error details here"
}
```

**cURL Example:**
```bash
curl -X POST http://localhost:5000/api/roadmap \
  -H "Content-Type: application/json" \
  -d '{
    "goal": "Web Developer",
    "skillLevel": "Beginner",
    "language": "English"
  }'
```

**JavaScript/Fetch Example:**
```javascript
fetch('http://localhost:5000/api/roadmap', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    goal: 'Web Developer',
    skillLevel: 'Beginner',
    language: 'English'
  })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));
```

---

### 2. Get Career Goals

**Endpoint:** `GET /api/goals`

**Description:** Returns list of all available career goals.

**Response (200):**
```json
{
  "success": true,
  "data": [
    "Web Developer",
    "AI Engineer",
    "Data Scientist",
    "Mobile Developer",
    "DevOps Engineer",
    "Cloud Architect",
    "Full Stack Developer",
    "Machine Learning Engineer"
  ]
}
```

**cURL Example:**
```bash
curl http://localhost:5000/api/goals
```

**JavaScript/Fetch Example:**
```javascript
fetch('http://localhost:5000/api/goals')
  .then(response => response.json())
  .then(data => console.log(data.data))
  .catch(error => console.error('Error:', error));
```

---

### 3. Get Sample Response

**Endpoint:** `GET /api/sample`

**Description:** Returns sample roadmap data for testing/documentation purposes.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "title": "Web Development Learning Path",
    "duration": "6-8 months",
    "description": "Complete roadmap to become a web developer from scratch",
    "roadmap": [
      {
        "phase": 1,
        "title": "HTML & CSS Fundamentals",
        "duration": "4 weeks",
        "description": "Learn the building blocks of web pages",
        "topics": [...]
      }
    ],
    "courses": [...],
    "resources": {...},
    "nextSteps": [...]
  }
}
```

**cURL Example:**
```bash
curl http://localhost:5000/api/sample
```

---

### 4. Health Check

**Endpoint:** `GET /health`

**Description:** Server health and status check.

**Response (200):**
```json
{
  "status": "Server is running"
}
```

**cURL Example:**
```bash
curl http://localhost:5000/health
```

---

## Data Structures

### Roadmap Phase Object
```json
{
  "phase": 1,
  "title": "Phase Title",
  "duration": "4 weeks",
  "description": "Phase description",
  "topics": [
    "Topic 1",
    "Topic 2",
    "Topic 3"
  ]
}
```

### Course Object
```json
{
  "id": 1,
  "title": "Course Title",
  "platform": "Udemy|Coursera|FreeCodeCamp|YouTube",
  "type": "paid|free",
  "rating": 4.8,
  "students": 1000000,
  "price": "$14.99|Free",
  "url": "https://...",
  "duration": "40 hours"
}
```

### Resource Object
```json
{
  "platform": "YouTube|Documentation|Blog",
  "channels": [
    {
      "name": "Channel/Resource Name",
      "url": "https://...",
      "content": "Description"
    }
  ]
}
```

---

## Error Handling

### Common Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 400 | Missing required fields | Goal, skillLevel, or language not provided |
| 400 | Invalid skill level | Skill level must be Beginner, Intermediate, or Advanced |
| 400 | Invalid language | Language must be English or Hindi |
| 500 | Error generating roadmap | Server error - check logs |
| 404 | Route not found | Endpoint does not exist |

### Error Response Format
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error (only in development)"
}
```

---

## Rate Limiting

No rate limiting implemented (development version).
For production, implement:
- 100 requests per minute per IP
- 10,000 requests per day per IP

---

## Authentication

Not required for development version.
For production, implement:
- API key authentication
- JWT tokens
- OAuth 2.0

---

## CORS

Configured for:
```
Origin: http://localhost:5173
Methods: GET, POST, OPTIONS
Headers: Content-Type, Authorization
```

---

## Response Format

All responses follow this format:

**Success:**
```json
{
  "success": true,
  "data": { /* response data */ }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error (development only)"
}
```

---

## Supported Career Goals

1. Web Developer
2. AI Engineer
3. Data Scientist
4. Mobile Developer
5. DevOps Engineer
6. Cloud Architect
7. Full Stack Developer
8. Machine Learning Engineer
9. Backend Developer
10. Frontend Developer
+ 40+ more...

---

## Supported Languages

1. **English** - All content in English
2. **Hindi** - हिंदी - All content in Hindi

---

## Testing

### Postman Collection

```json
{
  "info": {
    "name": "CourseGPT API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Generate Roadmap",
      "request": {
        "method": "POST",
        "url": "{{base_url}}/api/roadmap",
        "body": {
          "mode": "raw",
          "raw": "{\"goal\": \"Web Developer\", \"skillLevel\": \"Beginner\", \"language\": \"English\"}"
        }
      }
    },
    {
      "name": "Get Goals",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/goals"
      }
    },
    {
      "name": "Get Sample",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/api/sample"
      }
    },
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "url": "{{base_url}}/health"
      }
    }
  ]
}
```

---

## Example Workflows

### Workflow 1: Generate Roadmap
```
1. GET /api/goals → Get available career options
2. POST /api/roadmap → Generate roadmap for selected goal
3. Display response in frontend
```

### Workflow 2: Test API
```
1. GET /health → Verify server is running
2. GET /api/sample → Get example response structure
3. POST /api/roadmap → Test with real parameters
```

---

## Environment Variables

**Required:**
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

**Optional:**
- `OPENAI_API_KEY` - For real AI responses
- `CORS_ORIGIN` - Frontend URL

---

## Version History

### v1.0.0 (Current)
- Initial release
- POST /api/roadmap
- GET /api/goals
- GET /api/sample
- GET /health
- Mock data with 50+ career paths
- OpenAI integration with fallback

---

## Support & Issues

For issues or feature requests:
1. Check SETUP.md for troubleshooting
2. Verify all dependencies are installed
3. Check environment variables
4. Review server logs

---

**API Documentation Complete** ✅
