# Epreuves - Enterprise Grading Application

Epreuves is a professional DELF B1 French exam grading portal designed for "HERE AND NOW - The Language Institute". It features automated MCQ grading, AI-powered written production assessment with technical highlighting, and an interactive Voice Bot for oral production.

## 🚀 Quick Start

### Prerequisites
- [Docker](https://www.docker.com/products/docker-desktop/) & Docker Compose
- [Node.js](https://nodejs.org/) (v18+)
- [Ollama](https://ollama.ai/) (for AI grading)

### 1. Setup AI Model
Ensure Ollama is running and the required model is pulled:
```bash
ollama pull gpt-oss:20b
```

### 2. Environment Configuration
Create a `.env` file in the `backend/` directory. 

**For Docker execution:**
```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/epreuves?schema=public"
JWT_SECRET="your_super_secret_key"
OLLAMA_URL="http://host.docker.internal:11434"
PORT=5002
```

**For Local execution (if DB is in Docker):**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5435/epreuves?schema=public"
```

### 3. Run with Docker (Recommended)
The easiest way to run the entire stack (Database, Backend, Frontend):
```bash
docker-compose up --build
```
- **Frontend:** [http://localhost:5174](http://localhost:5174)
- **Backend:** [http://localhost:5002](http://localhost:5002)
- **Database (Host Port):** `5435` (Changed to avoid local conflicts)

### 4. Manual Development Setup

#### Backend
```bash
cd backend
npm install
npx prisma migrate dev
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 🏗️ Architecture
- **Frontend:** React (Vite), Tailwind CSS, Lucide Icons.
- **Backend:** Node.js (Express), Prisma ORM.
- **Database:** PostgreSQL.
- **AI Integration:** Ollama (`gpt-oss:20b`) for Written & Oral Production.
- **Voice Bot:** Web Speech API (STT/TTS).

## 📝 Exam Structure
1. **Oral Comprehension (25 pts):** MCQ-based, auto-graded.
2. **Written Comprehension (25 pts):** MCQ-based, auto-graded.
3. **Written Production (25 pts):** AI-graded with technical highlighting.
4. **Oral Production (25 pts):** Interactive Voice Bot with AI assessment.

---
*Language Learning is a Journey* - **HERE AND NOW - The Language Institute**
