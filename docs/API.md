# CareerPilot AI API Documentation

# Base URL

```
http://localhost:8000
```

---

# Authentication

All protected endpoints require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

# Authentication APIs

## Register

### Endpoint

```
POST /auth/register
```

### Request

```json
{
  "name": "Hema",
  "email": "hema@gmail.com",
  "password": "12345678"
}
```

### Response

```json
{
  "success": true,
  "message": "User registered successfully"
}
```

---

## Login

```
POST /auth/login
```

### Request

```json
{
  "email": "hema@gmail.com",
  "password": "12345678"
}
```

Returns

- User Details
- JWT Token

---

## Current User

```
GET /auth/me
```

Returns

- User Information

---

# Resume APIs

## Upload Resume

```
POST /upload
```

Supported

- PDF
- DOCX
- JPG
- PNG

Returns

- Resume ID
- Workspace
- Number of Chunks

---

## Resume History

```
GET /resumes
```

Returns all resumes uploaded by the current user.

---

## Delete Resume

```
DELETE /resumes/{resume_id}
```

Deletes the selected resume.

---

# AI APIs

## Resume Analysis

```
POST /analyze
```

Returns

- ATS Score
- Technical Score
- Project Score
- Communication Score
- Strengths
- Weaknesses
- Recommendations

---

## Resume Chat

```
POST /chat
```

Request

```json
{
    "resume_id":"...",
    "question":"What skills do I have?"
}
```

Returns AI-generated response based on RAG.

---

## Job Match

```
POST /job-match
```

Request

```json
{
    "resume_id":"...",
    "job_description":"..."
}
```

Returns

- Match Score
- Missing Skills
- Recommendations
- Interview Questions

---

## Report

```
POST /report
```

Returns

PDF report location.

---

# Error Codes

| Code | Meaning |
|------|----------|
|200|Success|
|201|Created|
|400|Bad Request|
|401|Unauthorized|
|404|Not Found|
|500|Internal Server Error|