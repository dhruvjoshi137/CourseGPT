# CourseGPT - Deployment Guide

## Production Deployment

This guide covers deploying CourseGPT to production environments.

---

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Environment variables configured
- [ ] Database setup (if using MongoDB)
- [ ] API keys secured
- [ ] CORS origins updated
- [ ] Frontend build tested locally
- [ ] Backend optimized
- [ ] Error logging configured
- [ ] Security headers added
- [ ] API rate limiting enabled

---

## Backend Deployment

### Option 1: Heroku

**Requirements:**
- Heroku CLI installed
- Heroku account

**Steps:**

1. Initialize git repo:
```bash
cd backend
git init
git add .
git commit -m "Initial commit"
```

2. Create Heroku app:
```bash
heroku create coursegpt-backend
```

3. Set environment variables:
```bash
heroku config:set PORT=5000
heroku config:set OPENAI_API_KEY=sk-your_key
heroku config:set NODE_ENV=production
heroku config:set CORS_ORIGIN=https://your-frontend-domain.com
```

4. Deploy:
```bash
git push heroku main
```

5. View logs:
```bash
heroku logs --tail
```

---

### Option 2: AWS EC2

**Requirements:**
- AWS account
- EC2 instance (t2.micro or higher)
- Node.js installed on instance

**Steps:**

1. SSH into instance:
```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

2. Clone repository:
```bash
git clone your-repo-url
cd backend
```

3. Install dependencies:
```bash
npm install --production
```

4. Create .env file:
```bash
nano .env
# Add production environment variables
```

5. Install PM2 for process management:
```bash
npm install -g pm2
pm2 start server.js --name "coursegpt-api"
pm2 save
pm2 startup
```

6. Setup Nginx reverse proxy:
```bash
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/default
# Configure upstream to localhost:5000
```

7. Restart Nginx:
```bash
sudo systemctl restart nginx
```

---

### Option 3: Railway

**Requirements:**
- Railway account

**Steps:**

1. Connect GitHub repository
2. Create new project
3. Add backend service from repository
4. Set environment variables in Railway dashboard
5. Deploy automatically on push

---

### Option 4: DigitalOcean App Platform

**Steps:**

1. Create new app
2. Connect GitHub repository
3. Configure service:
   - Build: `npm install`
   - Run: `npm start`
4. Set environment variables
5. Deploy

---

## Frontend Deployment

### Option 1: Vercel

**Requirements:**
- Vercel account
- GitHub repository

**Steps:**

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Set environment variables:
   - `VITE_API_URL=https://your-api-domain.com/api`
5. Deploy

**Automatic deploys:** Every push to main triggers deployment

---

### Option 2: Netlify

**Steps:**

1. Connect GitHub repository
2. Configure build:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Add environment variables
4. Deploy

---

### Option 3: GitHub Pages

**Steps:**

1. Update vite.config.js:
```javascript
export default {
  base: '/coursegpt/',
  // ... other config
}
```

2. Build project:
```bash
npm run build
```

3. Deploy to gh-pages:
```bash
npm install --save-dev gh-pages
npm run deploy
```

---

### Option 4: AWS S3 + CloudFront

**Steps:**

1. Create S3 bucket
2. Build frontend:
```bash
npm run build
```

3. Upload dist folder to S3
4. Configure CloudFront distribution
5. Set up Route 53 DNS

---

## Docker Deployment

### Backend Dockerfile

Create `backend/Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

ENV PORT=5000
EXPOSE 5000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t coursegpt-backend .
docker run -p 5000:5000 --env-file .env coursegpt-backend
```

### Frontend Dockerfile

Create `frontend/Dockerfile`:
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      PORT: 5000
      OPENAI_API_KEY: ${OPENAI_API_KEY}
      NODE_ENV: production
      CORS_ORIGIN: http://localhost:3000

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    environment:
      VITE_API_URL: http://localhost:5000/api
```

Run:
```bash
docker-compose up -d
```

---

## Environment Variables for Production

### Backend Production (.env)
```env
PORT=5000
OPENAI_API_KEY=sk-your_actual_key
NODE_ENV=production
CORS_ORIGIN=https://your-frontend-domain.com
DB_MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/coursegpt
LOG_LEVEL=info
```

### Frontend Production (.env.local)
```env
VITE_API_URL=https://api.your-domain.com
```

---

## Performance Optimization

### Backend

1. **Enable compression:**
```javascript
import compression from 'compression';
app.use(compression());
```

2. **Implement caching:**
```javascript
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
```

3. **Add rate limiting:**
```javascript
import rateLimit from 'express-rate-limit';
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);
```

### Frontend

1. **Code splitting** - Done by Vite by default
2. **Image optimization** - Use WebP format
3. **Lazy loading** - React.lazy() for components
4. **Minification** - Automatic in production build

---

## Security Checklist

- [ ] HTTPS/SSL certificates installed
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation implemented
- [ ] SQL injection prevention (if using DB)
- [ ] XSS protection headers added
- [ ] CSRF tokens implemented (if needed)
- [ ] API keys not exposed in frontend
- [ ] Environment variables secured
- [ ] Error messages don't leak info
- [ ] HTTPS redirects configured
- [ ] Security headers added:

```
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
```

---

## Monitoring & Logging

### Backend Logging

```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Use in routes
logger.info('API call', { goal, skillLevel });
logger.error('Error generating roadmap', error);
```

### Monitor with Services

- **Sentry** - Error tracking
- **DataDog** - Full monitoring
- **New Relic** - Performance monitoring
- **CloudWatch** - AWS monitoring
- **ELK Stack** - Log aggregation

---

## Continuous Integration/Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Build backend
      run: |
        cd backend
        npm install
        npm test
    
    - name: Build frontend
      run: |
        cd frontend
        npm install
        npm run build
    
    - name: Deploy to production
      run: |
        # Your deployment script
```

---

## Rollback Plan

1. Keep previous version available
2. Use blue-green deployment strategy
3. Monitor for errors after deployment
4. Have quick rollback command ready:

```bash
# Heroku
heroku releases
heroku rollback v123

# Docker
docker pull coursegpt-backend:previous-version
docker stop current-container
docker run previous-version
```

---

## Cost Optimization

| Service | Cost | Tier | Notes |
|---------|------|------|-------|
| Vercel | Free | Hobby | Frontend hosting |
| Heroku | $7/month | Eco | Backend hosting |
| MongoDB | Free | M0 | Database (optional) |
| OpenAI | $0-20 | Pay-as-you-go | AI API |
| **Total** | **~$27/month** | - | Minimal cost setup |

---

## Performance Targets

- Backend response time: <500ms
- Frontend load time: <2s
- API uptime: 99.9%
- Lighthouse score: 90+

---

## Support & Troubleshooting

### Common Issues

**502 Bad Gateway:**
- Check backend is running
- Verify CORS origin
- Check port configuration

**Frontend can't reach API:**
- Verify API URL in .env
- Check CORS headers
- Test with curl command

**High latency:**
- Check server resources
- Enable caching
- Optimize database queries
- Use CDN for static files

---

## Post-Deployment

1. Test all endpoints
2. Monitor error logs
3. Set up alerts
4. Track performance metrics
5. Gather user feedback
6. Plan future improvements

---

## Additional Resources

- Heroku Deployment: https://devcenter.heroku.com/
- AWS Documentation: https://docs.aws.amazon.com/
- Vercel Docs: https://vercel.com/docs
- Docker Guide: https://docs.docker.com/

---

**Deployment Guide Complete** ✅

Ready to take CourseGPT live! 🚀
