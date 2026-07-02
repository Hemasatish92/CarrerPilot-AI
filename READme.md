# 🚀 CareerPilot AI

<p align="center">

AI-powered Resume Analysis, ATS Scoring, Job Matching and Career Assistant built using **React, FastAPI, LangChain, ChromaDB and Google Gemini/OpenAI/Ollama**.

</p>

<p align="center">

![Python](https://img.shields.io/badge/Python-3.12-blue)

![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)

![React](https://img.shields.io/badge/React-Frontend-61DAFB)

![LangChain](https://img.shields.io/badge/LangChain-RAG-orange)

![ChromaDB](https://img.shields.io/badge/ChromaDB-VectorDB-purple)

![License](https://img.shields.io/badge/License-MIT-yellow)

</p>

---

# 📖 Project Overview

CareerPilot AI is an AI-powered career assistant that helps job seekers evaluate and improve their resumes.

Instead of simply extracting resume text, the application builds a Retrieval-Augmented Generation (RAG) pipeline that enables users to chat with their resume, receive ATS-based evaluations, compare their resume against job descriptions, and generate professional reports.

The system combines Large Language Models with semantic search to provide contextual and personalized career guidance.

---

# ✨ Features

## Authentication

- User Registration
- Secure Login
- JWT Authentication
- Protected Routes
- User Profile

---

## Resume Upload

- PDF Upload
- DOCX Upload
- Image Upload
- Automatic Resume Parsing
- Resume Workspace Generation

---

## AI Resume Analysis

- ATS Score
- Technical Skill Score
- Project Score
- Communication Score
- Strengths
- Weaknesses
- Resume Improvement Suggestions

---

## AI Resume Chat

Users can ask questions such as:

- What are my strongest skills?
- What projects have I worked on?
- Which programming languages do I know?
- Summarize my experience.
- What certifications do I have?

The chatbot uses Retrieval-Augmented Generation (RAG) to answer based only on the uploaded resume.

---

## AI Job Matching

Compare a resume with any job description and receive:

- Match Score
- Missing Skills
- Missing Keywords
- Resume Improvements
- Recommended Projects
- Interview Questions

---

## Reports

Generate downloadable PDF reports containing:

- Resume Analysis
- ATS Score
- Job Match Score
- AI Recommendations

---

## Resume History

- View Uploaded Resumes
- Delete Resume
- Access Previous Reports

---

## Multi-Model Support

The application supports multiple LLM providers.

- Google Gemini
- OpenAI GPT
- Ollama (Local Models)

Users can switch models from the Settings page.

---

# 🖼 Screenshots

> Add screenshots after uploading them.

| Page | Screenshot |
|------|------------|
| Home | docs/images/home.png |
| Upload | docs/images/upload.png |
| Dashboard | docs/images/dashboard.png |
| Analysis | docs/images/analysis.png |
| Chat | docs/images/chat.png |
| Job Match | docs/images/jobmatch.png |
| Reports | docs/images/report.png |
| Resume History | docs/images/history.png |

---

# 🏗 Architecture

```
React + Vite
      │
      ▼
 FastAPI Backend
      │
 ├── Authentication
 ├── Resume Upload
 ├── Resume Analysis
 ├── Resume Chat
 ├── Job Matching
 ├── Report Generation
      │
      ▼
Resume Processing
      │
 ├── Text Extraction
 ├── Chunking
 ├── Embeddings
 ├── ChromaDB
 └── Retriever
      │
      ▼
Google Gemini / OpenAI / Ollama
```

---

# 🛠 Tech Stack

## Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios

---

## Backend

- FastAPI
- SQLAlchemy
- JWT Authentication
- SQLite
- Pydantic

---

## AI Stack

- LangChain
- ChromaDB
- Sentence Transformers
- Google Gemini
- OpenAI
- Ollama

---

## Report Generation

- ReportLab

---

# 📂 Project Structure

```
CareerPilot-AI

backend/
    app/
        api/
        auth/
        config/
        database/
        rag/
        reports/
        resume/
        schemas/
        services/
        utils/

frontend/
    src/
        components/
        context/
        hooks/
        layouts/
        pages/
        router/
        services/

docs/
README.md
LICENSE
```

---

# ⚙ Installation

## Clone

```bash
git clone https://github.com/YOUR_USERNAME/CareerPilot-AI.git

cd CareerPilot-AI
```

## Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate
```

Windows

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run

```bash
uvicorn app.main:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 🔑 Environment Variables

Create a `.env` file inside the backend directory.

```env
GOOGLE_API_KEY=YOUR_API_KEY

OPENAI_API_KEY=YOUR_API_KEY

JWT_SECRET=YOUR_SECRET_KEY
```

---

# 📡 API Endpoints

## Authentication

- POST /auth/register
- POST /auth/login
- GET /auth/me

---

## Resume

- POST /upload
- GET /resumes
- DELETE /resumes/{id}

---

## AI

- POST /analyze
- POST /chat
- POST /job-match
- POST /report

---

# 🚀 Future Improvements

- AI Cover Letter Generator
- AI Resume Rewriter
- AI Career Roadmap
- AI Mock Interview
- Resume Version Comparison
- Cloud Storage Integration
- Email Notifications

---

# 👨‍💻 Author

**Hema S**

Bachelor of Engineering (Computer Science)

---

# 📄 License

This project is licensed under the MIT License.