# CareerPilot AI Architecture

# Overview

CareerPilot AI is a full-stack AI-powered resume analysis platform.

The application combines Retrieval-Augmented Generation (RAG), Large Language Models, vector databases, and modern web technologies to provide intelligent resume analysis, conversational querying, ATS evaluation, and job matching.

---

# High Level Architecture

```
                    User

                      │

          React + TypeScript Frontend

                      │

                 REST API (HTTP)

                      │

          FastAPI Backend Application

                      │

 ┌───────────────────────────────────────────────┐
 │                                               │
 │ Authentication (JWT)                          │
 │ Resume Upload                                 │
 │ Resume Analysis                               │
 │ Resume Chat                                   │
 │ Job Matching                                  │
 │ Report Generation                             │
 │ Resume History                                │
 │ Settings                                      │
 │                                               │
 └───────────────────────────────────────────────┘

                      │

      Resume Processing Pipeline

                      │

        PDF / DOCX / Image Extraction

                      │

               Resume Text

                      │

             Text Chunking

                      │

             Embedding Model

                      │

               ChromaDB

                      │

              Semantic Search

                      │

               Retrieved Context

                      │

          Gemini / OpenAI / Ollama

                      │

                AI Response
```

---

# System Components

## Frontend

Technology

- React
- TypeScript
- Tailwind CSS
- React Router
- Axios

Responsibilities

- User Authentication
- Resume Upload
- Dashboard
- Chat Interface
- Job Match Interface
- Report Download
- Resume History
- Settings

---

## Backend

Technology

- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication

Responsibilities

- Authentication
- File Upload
- Resume Parsing
- AI Services
- Report Generation
- Resume History
- API Management

---

## Resume Processing

Supported formats

- PDF
- DOCX
- PNG
- JPG

Processing pipeline

```
Upload

↓

Extract Text

↓

Clean Text

↓

Chunk Text

↓

Generate Embeddings

↓

Store in ChromaDB
```

---

## RAG Pipeline

The application uses Retrieval-Augmented Generation instead of sending the entire resume directly to the LLM.

Pipeline

```
User Question

↓

Embedding

↓

Similarity Search

↓

Relevant Resume Chunks

↓

Prompt Construction

↓

Gemini / OpenAI / Ollama

↓

AI Response
```

Advantages

- Lower token usage
- Better accuracy
- Reduced hallucinations
- Faster responses

---

# AI Modules

## Resume Analysis

Input

Resume

Output

- ATS Score
- Technical Score
- Communication Score
- Project Score
- Strengths
- Weaknesses
- Recommendations

---

## Resume Chat

Input

Question

Output

Context-aware answer using RAG.

---

## Job Matching

Inputs

Resume

Job Description

Outputs

- Match Score
- Missing Skills
- Missing Keywords
- Recommended Projects
- Interview Questions

---

## Report Generator

Creates downloadable PDF reports containing

- Resume Analysis
- ATS Score
- Job Match
- Recommendations

---

# Authentication Flow

```
Register

↓

Password Hashing

↓

SQLite

↓

Login

↓

JWT Token

↓

Frontend

↓

Authorization Header

↓

Protected APIs
```

---

# Database Design

Users

```
id

name

email

password

created_at
```

---

Resumes

```
id

resume_id

filename

workspace

uploaded_at

user_id
```

---

# Folder Architecture

```
backend/

app/

api/

auth/

config/

database/

rag/

resume/

schemas/

services/

utils/

frontend/

src/

components/

pages/

router/

hooks/

layouts/

context/

services/

docs/
```

---

# AI Workflow

```
Upload Resume

↓

Resume Extraction

↓

Chunking

↓

Embeddings

↓

Vector Database

↓

Resume Analysis

↓

Dashboard

↓

Chat

↓

Job Match

↓

Report
```

---

# Security

Implemented

- JWT Authentication
- Protected APIs
- Password Hashing
- User Isolation
- Resume Ownership Validation

---

# Future Architecture

Future improvements include

- PostgreSQL
- Redis Cache
- Docker
- Kubernetes
- CI/CD
- AWS Deployment
- Multi-Agent AI
- Streaming Responses