# AI Resume & Job Matcher

An AI-powered web application that analyzes resumes against job descriptions, calculates resume-job compatibility and ATS scores, identifies skill gaps, and provides personalized job recommendations.

## Overview

AI Resume & Job Matcher helps job seekers understand how well their resume matches a target role.

The application allows users to:

- Upload a resume in PDF or DOCX format
- Extract resume content automatically
- Analyze the resume against a job description using AI
- Calculate a resume-job match score
- Calculate an ATS compatibility score
- Identify matched and missing skills
- Generate personalized resume improvement suggestions
- View skill gaps and a learning roadmap
- Explore recommended job opportunities
- Maintain a history of previous resume analyses
- Manage profile and target-role information

## Key Features

### AI Resume Analysis

The application uses Google's Gemini API to analyze a resume against a target job description and generate:

- Match score
- Matched skills
- Missing skills
- Resume strengths
- Resume weaknesses
- Improvement suggestions

### ATS Checker

The ATS checker evaluates resume compatibility based on:

- Relevant keywords
- Technical skills
- Job requirements
- Project relevance
- Education relevance
- Overall alignment with the target role

It provides an ATS score along with matched keywords, missing keywords, and recommendations.

### Skill Gap Roadmap

The application identifies missing skills from the target job description and presents them as areas for improvement.

### Job Recommendations

Jobs are ranked based on the user's target role and relevant skills extracted from the resume analysis.

> Note: The current job listings are sample opportunities used to demonstrate the application's AI-powered job matching functionality.

### Analysis History

Previous resume analyses are stored and can be reviewed later, allowing users to compare results across different resumes and job descriptions.

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- React Router
- Lucide React

### Backend

- Python
- Django
- Django REST Framework
- SQLite

### AI

- Google Gemini API

### Resume Processing

- PyMuPDF
- python-docx

### Development Tools

- Git
- GitHub
- Visual Studio Code

## Application Architecture

```text
React Frontend
       |
       | REST API
       v
Django REST Backend
       |
       +------------------+
       |                  |
       v                  v
Resume Processing     Gemini AI
       |                  |
       +--------+---------+
                |
                v
        Resume Analysis
        ATS Evaluation
        Skill Gap Analysis
                |
                v
          React Dashboard
```

## Project Structure

```text
AI-Resume-Job-Matcher/
│
├── backend/
│   ├── api/
│   │   ├── ai_service.py
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── resume_parser.py
│   │
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── ...
│   │
│   ├── manage.py
│   └── requirements.txt
│
├── src/
│   ├── components/
│   │   └── Sidebar.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── AnalyzeResume.jsx
│   │   ├── AnalysisResults.jsx
│   │   ├── ATSChecker.jsx
│   │   ├── JobRecommendations.jsx
│   │   ├── SkillGapRoadmap.jsx
│   │   ├── History.jsx
│   │   ├── Profile.jsx
│   │   └── JobDetails.jsx
│   │
│   ├── App.jsx
│   └── App.css
│
├── public/
├── package.json
├── vite.config.js
└── README.md
```

## How It Works

### 1. Upload Resume

The user uploads a PDF or DOCX resume and enters a target job description.

### 2. Resume Processing

The Django backend extracts readable text from the uploaded resume.

### 3. AI Analysis

The extracted resume content and job description are sent to Gemini for analysis.

### 4. Match Analysis

The system identifies:

- Matching skills
- Missing skills
- Strengths
- Weaknesses
- Improvement suggestions

### 5. ATS Evaluation

The resume is evaluated for ATS compatibility and relevant keywords.

### 6. Personalized Results

The results are displayed through the React dashboard, including scores, skill gaps, recommendations, and analysis history.

## Local Setup

### Prerequisites

Make sure you have installed:

- Node.js
- Python
- Git

### Clone the Repository

```bash
git clone https://github.com/Likhitha1512/AI-Resume-Job-Matcher.git
cd AI-Resume-Job-Matcher
```

### Frontend Setup

```bash
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

### Backend Setup

Open another terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Create the environment file:

```text
backend/.env
```

Add your Gemini API key:

```text
GEMINI_API_KEY=your_api_key_here
```

Then start Django:

```bash
python manage.py runserver
```

The backend runs at:

```text
http://127.0.0.1:8000
```

## Environment Variables

The Gemini API key is stored locally in:

```text
backend/.env
```

The `.env` file is intentionally excluded from GitHub using `.gitignore`.

Never commit API keys or other secrets to the repository.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/resumes/upload/` | Upload and process a resume |
| GET | `/api/resumes/latest/` | Retrieve the latest resume |
| GET | `/api/resumes/history/` | Retrieve previous analyses |
| GET | `/api/resumes/<id>/` | Retrieve a specific resume |
| POST | `/api/resumes/<id>/analyze/` | Analyze resume using Gemini |
| POST | `/api/resumes/<id>/ats/` | Calculate ATS score |

## Future Improvements

Potential future enhancements include:

- Real-time job listings through a job-search API
- User authentication and account management
- Resume version comparison
- Resume improvement suggestions with AI-generated examples
- More advanced skill extraction
- Personalized learning resources
- Resume export functionality
- Cloud deployment
- Production database integration

## Project Goal

The goal of this project is to combine AI, full-stack development, and practical career tools into a single application that helps candidates understand and improve their resumes for specific job roles.

## Author

**Likhitha**

B.Tech Computer Science and Engineering

GitHub: https://github.com/Likhitha1512