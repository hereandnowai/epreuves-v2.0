# Project Tasks: Epreuves - Enterprise Grading Application

## Methodology: Agile (Scrum)

---

## Phase 1: Foundation & Authentication (Sprint 1)
*Goal: Set up the project structure and user authentication.*

- [ ] **Task 1.1: Project Initialization**
  - [ ] Initialize React (Vite) frontend on port 5174.
  - [ ] Initialize Node.js/Express backend on port 5002.
  - [ ] Set up Postgres database with Sequelize/Prisma.
  - [ ] Configure Docker Compose for local development.
- [ ] **Task 1.2: Branding & UI Setup**
  - [ ] Implement Canadian-themed CSS/Tailwind config using `#D80621`.
  - [ ] Add HERE AND NOW branding (logos, slogans) to the layout.
- [ ] **Task 1.3: Authentication System**
  - [ ] Implement JWT-based login for Students and Admins.
  - [ ] Create protected routes for Dashboard and Admin Panel.

## Phase 2: Exam Engine & Auto-Evaluation (Sprint 2)
*Goal: Build the core exam taking interface and MCQ auto-grading.*

- [ ] **Task 2.1: Exam Interface**
  - [ ] Create a multi-step exam component.
  - [ ] Implement timer and auto-save functionality.
- [ ] **Task 2.2: Oral Comprehension Module**
  - [ ] Integrate audio player for `delf-b1-tp-coll-exemple1-integral.mp3`.
  - [ ] Build MCQ interface for oral comprehension.
- [ ] **Task 2.3: Written Comprehension Module**
  - [ ] Build MCQ and short-answer interface for written comprehension.
- [ ] **Task 2.4: Auto-Evaluation Logic**
  - [ ] Implement rule-based grading for MCQs using `delf-b1-tp-correcteur-coll-exemple1.pdf` data.

## Phase 3: AI Integration - Written Production (Sprint 3)
*Goal: Integrate LLM for grading written essays.*

- [ ] **Task 3.1: Written Production Interface**
  - [ ] Create a rich text editor for student essays.
- [ ] **Task 3.2: Ollama Integration**
  - [ ] Set up connection to `gpt-oss:20b` model.
  - [ ] Design prompts for DELF B1 scoring grid (25 marks).
- [ ] **Task 3.3: AI Feedback UI**
  - [ ] Implement "Technical Highlighting" in the UI to show AI-detected errors and suggestions.

## Phase 4: Voice Bot & Oral Production (Sprint 4)
*Goal: Develop the interactive voice assessment tool.*

- [ ] **Task 4.1: Voice Bot Development**
  - [ ] Implement Speech-to-Text (STT) for capturing student responses.
  - [ ] Implement Text-to-Speech (TTS) for bot communication.
- [ ] **Task 4.2: Oral Assessment Logic**
  - [ ] Program the bot to follow DELF B1 oral production prompts.
  - [ ] Implement scoring logic based on fluency, vocabulary, and grammar.

## Phase 5: Admin Panel & Analytics (Sprint 5)
*Goal: Provide tools for administrators to manage exams and view data.*

- [ ] **Task 5.1: Exam Assignment**
  - [ ] Build interface for Admins to assign `delf-b1-tp-candidat-coll-exemple1.pdf` to students.
- [ ] **Task 5.2: Results Review & Approval**
  - [ ] Create a workflow for Admins to review AI-graded results before publishing.
- [ ] **Task 5.3: Analytics Dashboard**
  - [ ] Implement charts for student performance trends and exam statistics.

## Phase 6: Deployment & Final Polish (Sprint 6)
*Goal: Final testing and production deployment.*

- [ ] **Task 6.1: End-to-End Testing**
  - [ ] Perform full exam walkthroughs for all 4 parts.
  - [ ] Validate grading accuracy against the correcteur PDF.
- [ ] **Task 6.2: Deployment**
  - [ ] Deploy Frontend to Cloudflare.
  - [ ] Deploy Backend and Database to self-hosted environment.
- [ ] **Task 6.3: Documentation**
  - [ ] Finalize user manuals for Students and Admins.
