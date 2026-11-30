# Acadex — Smart Academic Tracking & Exam Preparation System

> **Tagline**: "Master Your Semester. Prepare Smarter."
> **Supporting Line**: "Track your syllabus, practice smarter, and prepare for every exam with AI-powered academic tools."

**Acadex** is a modern EdTech SaaS platform designed for Computer Science & Engineering (CSE) and other engineering students. It combines academic syllabus tracking, independent Mid & Final exam progress metrics, topic-wise practice sets, Previous Year Questions (PYQs), mock tests, AI question generation, AI answer evaluation, AI weak-topic analysis, personalized study schedules, and a Retrieval-Augmented Generation (RAG) PDF Tutor.

---

## Key Features

1. **Smart Academic Syllabus Tracking**:
   - Independent Mid-semester (72%) and Final-semester (45%) progress indicators.
   - Module accordions with topic completion checkboxes and learning objectives.
2. **AI-Powered Exam Preparation**:
   - **AI Question Generator**: Custom MCQs, short questions, and long essay prompts with model answers and explanations.
   - **Acadex AI Study Assistant**: Interactive academic chat for concept breakdowns, step-by-step guidance, and study strategies.
   - **AI Answer Evaluation**: Grades student written answers (e.g. 8/10) with detailed feedback on strengths, missing points, and model answers.
   - **Weak Topic Analysis**: Visual dashboard classifying Strong, Average, and Weak topics based on quiz accuracy and attempt frequency.
   - **AI Study Schedule**: Personalized daily task planner based on exam target dates and available daily hours.
3. **PDF Tutor (RAG Engine)**:
   - Drag-and-drop PDF upload for syllabus files and lecture slides.
   - Text extraction, chunking, and grounded Q&A with page citations (e.g., `[Page 2, Chunk 3]`).
4. **Previous Year Questions (PYQs) & Learning Resources**:
   - Filterable PYQ database with step-by-step model solutions.
   - Curated video lectures, articles, and documentation links per topic.
5. **Mock Test Engine**:
   - Timed exam simulation with question palette (Answered, Unanswered, Marked for Review) and score analytics summary.
6. **Faculty & Admin Management Portal**:
   - Protected `/admin/*` workspace with CRUD operations for courses, syllabi, questions, PYQs, resources, mock tests, and AI content review workflows (`Draft` -> `Approved` / `Rejected`).

---

## Technology Stack

- **Frontend**: React.js, Vite, React Router, Tailwind CSS, Lucide Icons, Recharts, date-fns, Firebase SDK.
- **Backend**: Node.js, Express.js, REST API, Firebase Admin SDK, Mongoose (MongoDB ODM), Multer, pdf-parse.
- **Authentication**: Firebase Authentication (Email/Password & Google Sign-In) with Express token verification middleware.
- **Database**: MongoDB & MongoDB Atlas.

---

## Getting Started

### Prerequisites
- Node.js v18+
- NPM / NPX
- MongoDB (local or MongoDB Atlas connection string)

### 1. Environment Setup

Copy `.env.example` files to `.env` in both `/backend` and `/frontend`:

**Backend (`/backend/.env`)**:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/acadex_db
FIREBASE_PROJECT_ID=acadex-app
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@acadex-app.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=""
AI_API_KEY=""
FRONTEND_URL=http://localhost:3000
```

**Frontend (`/frontend/.env`)**:
```env
VITE_FIREBASE_API_KEY=""
VITE_FIREBASE_AUTH_DOMAIN="acadex-app.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="acadex-app"
VITE_FIREBASE_STORAGE_BUCKET="acadex-app.appspot.com"
VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
VITE_FIREBASE_APP_ID="1:1234567890:web:abcdef"
VITE_API_BASE_URL=http://localhost:5000/api
```

### 2. Backend Server

```bash
cd backend
npm install
npm run dev
```

The backend server runs on `http://localhost:5000`. Seed data is loaded into the system on start.

### 3. Frontend Client

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server opens at `http://localhost:3000`.

---

## Production Deployment

- **Frontend**: Deploy `/frontend` to **Vercel**. Set environment variables `VITE_*`.
- **Backend**: Deploy `/backend` to **Render** or **Railway**. Set `MONGO_URI`, `FIREBASE_*`, `AI_API_KEY`.

---

## License

Created for academic tracking & engineering exam preparation. © 2026 Acadex.
