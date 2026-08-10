# 🤖 AI Resume Analyzer

An AI-powered Resume Analyzer that evaluates resumes against job descriptions and provides intelligent insights such as **ATS Score, Job Match, Skills Analytics, Resume Section Analysis, AI Suggestions, and Recommended Job Roles**.

The application is designed with a modern **premium glassmorphism dashboard** and a responsive interface for desktop, tablet, and mobile devices.

---

## 🚀 Features

### 📄 Resume Upload

* Upload resume files through the web interface
* Drag-and-drop resume upload
* Resume file preview
* Resume text extraction through the backend
* Supports resume analysis workflow

### 🎯 ATS Score

The system analyzes the uploaded resume and calculates an ATS compatibility score based on the resume content.

The dashboard provides:

* ATS Score
* Resume Grade
* Resume Strength
* Visual score representation

### 💼 Job Match

Users can enter a target job description.

The application compares the resume against the provided job description and generates a job compatibility score.

### 🛠 Skills Analytics

The system extracts skills from the uploaded resume and categorizes them for easier analysis.

Examples include:

* Programming Languages
* Web Technologies
* Frameworks
* Databases
* Tools
* Other Technical Skills

Skills are visualized using interactive charts.

### 📑 Resume Sections

The analyzer identifies important resume sections such as:

* Contact Information
* Professional Summary
* Education
* Experience
* Projects
* Skills
* Certifications
* Achievements

The dashboard visually presents the availability of important sections.

### 🤖 AI Suggestions

The system provides intelligent recommendations to improve the resume.

Examples:

* Add missing information
* Improve project descriptions
* Strengthen technical skills
* Improve resume content
* Improve ATS compatibility
* Add relevant certifications

### 💼 Recommended Job Roles

Based on the extracted skills, the system suggests suitable job roles.

Examples:

* Software Developer
* Full Stack Developer
* Backend Developer
* Frontend Developer
* Java Developer
* Python Developer
* Data Analyst

### 📥 Download Report

Users can download their resume analysis report as a PDF.

The report can contain:

* ATS Score
* Job Match
* Skills
* Resume Sections
* AI Suggestions
* Recommended Roles

### 🌙 Dark Mode

The frontend is designed with a modern dark glassmorphism interface and supports theme customization.

### 📱 Responsive Design

The dashboard adapts to:

* Desktop
* Laptop
* Tablet
* Mobile

---

# 🏗️ System Architecture

```text
                    ┌──────────────────────┐
                    │      User            │
                    │  Upload Resume       │
                    │  Job Description     │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   React Frontend     │
                    │      + Vite          │
                    └──────────┬───────────┘
                               │
                         Axios API
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Node.js Backend    │
                    │      Express         │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ Resume Processing     │
                    │ PDF Text Extraction   │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ AI Analysis Engine    │
                    │                      │
                    │ ATS Score             │
                    │ Skills Extraction     │
                    │ Job Matching          │
                    │ Resume Sections       │
                    │ Suggestions           │
                    │ Job Roles             │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ React Dashboard      │
                    │                      │
                    │ Charts               │
                    │ Scores               │
                    │ Suggestions          │
                    │ Reports              │
                    └──────────────────────┘
```

---

# 🛠️ Technology Stack

## Frontend

| Technology    | Purpose             |
| ------------- | ------------------- |
| React.js      | User Interface      |
| Vite          | Frontend Build Tool |
| Axios         | API Communication   |
| Recharts      | Data Visualization  |
| Framer Motion | Animations          |
| React Icons   | UI Icons            |
| CSS3          | Styling             |
| Glassmorphism | UI Design           |

## Backend

| Technology | Purpose                |
| ---------- | ---------------------- |
| Node.js    | Backend Runtime        |
| Express.js | REST API               |
| Multer     | File Upload            |
| PDF Parser | Resume Text Extraction |
| JavaScript | Backend Logic          |

---

# 📁 Project Structure

```text
AI-Resume-Analyzer/
│
├── client/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   │
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── Dashboard/
│   │   │   ├── ResumeUpload/
│   │   │   ├── ATSCard/
│   │   │   ├── JobMatch/
│   │   │   ├── SkillsChart/
│   │   │   ├── ResumeSections/
│   │   │   ├── Suggestions/
│   │   │   └── RecommendedRoles/
│   │   │
│   │   ├── pages/
│   │   │
│   │   ├── services/
│   │   │
│   │   ├── styles/
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   │
│   ├── controllers/
│   │
│   ├── routes/
│   │
│   ├── utils/
│   │   ├── extractSkills.js
│   │   ├── calculateATS.js
│   │   ├── extractSections.js
│   │   ├── generateSuggestions.js
│   │   ├── predictJobRoles.js
│   │   └── jobMatcher.js
│   │
│   ├── uploads/
│   │
│   ├── app.js
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-resume-analyzer.git
```

Move into the project:

```bash
cd ai-resume-analyzer
```

---

# 🖥️ Frontend Setup

Open the frontend directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally run at:

```text
http://localhost:5173
```

---

# ⚙️ Backend Setup

Open another terminal.

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
node app.js
```

The backend runs on:

```text
http://localhost:5000
```

---

# 🔌 API

## Health Check

```http
GET /
```

Response:

```text
AI Resume Analyzer Backend Running
```

---

## Resume Analysis

```http
POST /analyze
```

### Request

Multipart form data:

```text
resume
jobDescription
 Response

The backend returns analyzed resume information including:
json
{
  "atsScore": 82,
  "skills": [],
  "categorizedSkills": {},
  "sections": {},
  "suggestions": [],
  "jobRoles": [],
  "jobMatch": {}
}

# 📊 Dashboard

After successful analysis, the dashboard displays:
text
🎨 UI Design

The application uses a premium glassmorphism design based on:

* Dark backgrounds
* Transparent cards
* Blur effects
* Gradient elements
* Rounded corners
* Smooth transitions
* Responsive layouts
* Animated dashboard component

 🔄 Application Workflow

text
1. User opens application
          ↓
2. Upload Resume
          ↓
3. Enter Job Description
          ↓
4. Click Analyze Resume
          ↓
5. Frontend sends request using Axios
          ↓
6. Backend processes resume
          ↓
7. Resume text is extracted
          ↓
8. Skills are identified
          ↓
9. ATS score is calculated
          ↓
10. Job compatibility is calculated
          ↓
11. Resume sections are analyzed
          ↓
12. Suggestions are generated
          ↓
13. Recommended roles are predicted
          ↓
14. Results returned to React
          ↓
15. Dashboard displays analysis
          ↓
16. User downloads repor

 🔐 Security Considerations

The application should follow these security practices for production deployment:

* Validate uploaded file types
* Limit uploaded file size
* Sanitize extracted resume content
* Validate API requests
* Configure CORS correctly
* Avoid storing resumes unnecessarily
* Protect production API endpoints
* Use environment variables for secrets


 🚀 Future Enhancements

Possible future improvements include:

* AI-powered resume rewriting
* Cover letter generation
* Job recommendation engine
* LinkedIn profile analysis
* Resume keyword highlighting
* Advanced ATS keyword analysis
* Resume comparison
* Multiple resume versions
* User authentication
* Resume history
* Cloud storage
* Recruiter dashboard
* Job portal integration
* AI interview preparation
* Personalized career recommendations



🎯 Project Objective

The primary objective of this project is to develop an intelligent resume analysis platform that helps job seekers understand how effectively their resume matches a target job description.

The system combines automated resume processing, ATS scoring, skill extraction, job matching, visualization, and intelligent recommendations into a single user-friendly platform.


👩‍💻 Developer

**Medini Gunasekaran**

M.Sc. Software Systems

 📌 Project Status

text
Frontend        
Backend         
Resume Upload   
ATS Analysis    
Job Matching    
Skills Analysis 
Resume Sections 
AI Suggestions  
Job Roles       
PDF Report      
Responsive UI   
Glassmorphism   
