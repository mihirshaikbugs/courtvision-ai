# CourtVision AI - Complete Setup Guide

## ⚠️ IMPORTANT - START HERE

You're completely new to this? Follow these steps exactly in order:

### Step 1: Install Required Software (10 minutes)

You need to install 3 things on your computer:

**1. Python 3.10+**
- Go to https://www.python.org/downloads/
- Download Python 3.10 or higher
- **IMPORTANT**: During installation, check the box "Add Python to PATH"
- Verify it works: Open Command Prompt/Terminal and type `python --version`

**2. Node.js 18+**
- Go to https://nodejs.org/
- Download LTS version (18 or higher)
- Verify it works: Open Command Prompt/Terminal and type `node --version`

**3. Docker Desktop**
- Go to https://www.docker.com/products/docker-desktop
- Download for your operating system (Windows, Mac, or Linux)
- Install it and start Docker Desktop

### Step 2: Clone the Repository (5 minutes)

Open Command Prompt or Terminal and run:

```bash
git clone https://github.com/yourusername/courtvision-ai.git
cd courtvision-ai
git checkout initial-setup
```

(Replace "yourusername" with your actual GitHub username)

### Step 3: Run Everything with Docker (5 minutes)

In the same terminal, run:

```bash
docker-compose up
```

Wait for it to say something like "Application startup complete" - this takes 2-3 minutes.

### Step 4: Access Your Application

Open your web browser and go to:

- **Frontend (where you upload videos)**: http://localhost:3000
- **API Documentation**: http://localhost:8000/docs

---

## What Each Part Does

### Frontend (http://localhost:3000)
- Upload NBA videos
- See the shot probability analysis
- View statistics and charts

### Backend (http://localhost:8000)
- Processes videos
- Runs machine learning models
- Serves predictions to frontend

### Database
- PostgreSQL: Stores all your data
- Redis: Fast cache for real-time data

---

## Stopping Everything

Press `CTRL + C` in the terminal where `docker-compose up` is running.

---

## Folder Structure Explained

```
courtvision-ai/
│
├── backend/                    # Python backend (FastAPI)
│   ├── app/
│   │   ├── main.py            # Entry point
│   │   ├── config.py          # Settings
│   │   ├── routes/            # API endpoints
│   │   ├── models/            # Database models
│   │   └── database/          # Database setup
│   ├── requirements.txt        # Python packages needed
│   └── .env.example           # Settings template
│
├── frontend/                   # React web interface
│   ├── src/
│   │   ├── pages/             # Page components (Home, Upload, etc)
│   │   ├── components/        # Reusable UI components
│   │   ├── App.tsx            # Main app
│   │   └── index.css          # Styles
│   ├── package.json           # JavaScript packages needed
│   └── vite.config.ts         # Frontend settings
│
├── ml/                        # Machine Learning models
│   └── training/              # Scripts to train models
│
├── computer_vision/           # AI for analyzing video
│   ├── detection/             # Finding players/ball
│   ├── tracking/              # Following players
│   └── calibration/           # Converting pixel to court coords
│
├── tests/                     # Automated tests
│
├── docker-compose.yml         # Docker configuration
└── SETUP_GUIDE.md            # This file
```

---

## Common Issues & How to Fix Them

### "Address already in use" Error

**Problem**: Another program is using port 3000 or 8000

**Fix**: Change the port in `docker-compose.yml`
```yaml
ports:
  - "3001:3000"  # Change first number to 3001
```

### Docker Container Won't Start

**Problem**: Container exits immediately

**Fix**: Check logs to see what's wrong
```bash
docker-compose logs backend
docker-compose logs frontend
```

### Can't Connect to Database

**Problem**: Backend can't connect to PostgreSQL

**Fix**: 
1. Stop everything: `CTRL + C`
2. Reset Docker: `docker-compose down -v`
3. Start again: `docker-compose up`

### "Module not found" Error

**Problem**: Python can't find a package

**Fix**: The packages should be installed automatically by Docker. If not:
```bash
cd backend
pip install -r requirements.txt
```

### Port 5432 Already in Use (Database)

**Fix**: Postgres is already running. Either:
1. Stop the other Postgres instance
2. Or change the port in `docker-compose.yml`:
```yaml
postgres:
  ports:
    - "5433:5432"  # Use 5433 instead
```

---

## Next Steps After Setup

### 1. Upload Your First Video
- Go to http://localhost:3000
- Click "Upload" 
- Select an NBA video file (mp4, avi, or mov)
- Watch the AI analyze it!

### 2. Explore the API
- Open http://localhost:8000/docs
- This shows all available API endpoints
- Click "Try it out" on any endpoint to test it

### 3. Understand the Backend Code
- Backend code is in `backend/app/`
- Start with `backend/app/main.py` - this is where everything starts
- Routes (API endpoints) are in `backend/app/routes/`

### 4. Customize the Frontend
- Frontend code is in `frontend/src/`
- Pages are in `frontend/src/pages/`
- Components are in `frontend/src/components/`
- Edit `frontend/src/App.tsx` to customize the home page

### 5. Train ML Models
- See `ml/training/train_ensemble.py`
- This trains the shot probability prediction models

---

## How the System Works (Simple Version)

1. **You upload a video** (Frontend)
   ↓
2. **Backend receives it** (FastAPI)
   ↓
3. **Computer Vision detects players & ball** (YOLOv11)
   ↓
4. **AI tracks players across frames** (ByteTrack)
   ↓
5. **ML model predicts shot probability** (XGBoost, CatBoost, LightGBM)
   ↓
6. **Results displayed with beautiful UI** (React)
   ↓
7. **Data saved to database** (PostgreSQL)

---

## Development Tips

### Hot Reload
Both frontend and backend support "hot reload" - when you change code, it automatically restarts without you having to stop and start Docker.

### Viewing Logs
To see what's happening:
```bash
docker-compose logs -f backend  # Follow backend logs
docker-compose logs -f frontend # Follow frontend logs
```

### Modifying Code

**Backend (Python)**: Edit files in `backend/app/` - changes reload automatically
**Frontend (React)**: Edit files in `frontend/src/` - changes show up automatically in browser

---

## Environment Variables

These are in `.env` files and control how the app works.

**Backend** (`backend/.env`):
```
PORT=8000                          # What port backend runs on
DEBUG=True                         # Show debug messages
DATABASE_URL=postgresql://...      # Database connection string
USE_CUDA=True                      # Use GPU if available
```

**Frontend** (`frontend/.env`):
```
VITE_API_URL=http://localhost:8000 # Where to find backend
```

---

## If Something Breaks

### Step 1: Check Logs
```bash
docker-compose logs
```

### Step 2: Restart Everything
```bash
docker-compose down -v
docker-compose up
```

### Step 3: Rebuild From Scratch
```bash
docker-compose down -v
docker-compose build --no-cache
docker-compose up
```

### Step 4: Get Help
- Check the error message carefully
- Google the error message
- Check GitHub Issues in the repo
- Ask on Stack Overflow

---

## Real-World Workflow

Once you're comfortable:

1. **Make a change** (e.g., edit `backend/app/main.py`)
2. **Backend reloads** (automatic)
3. **Test in API docs** (http://localhost:8000/docs)
4. **Change frontend** (e.g., edit `frontend/src/App.tsx`)
5. **Frontend updates** (you see it in browser)
6. **Upload video** to test everything together
7. **Check results** in database

---

**You're all set! Welcome to CourtVision AI! 🏀🎯**

If you get stuck, remember: error messages are your friends. Read them carefully and they'll tell you what's wrong.
