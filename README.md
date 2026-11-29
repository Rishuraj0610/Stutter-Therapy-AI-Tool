# StutterCare AI — Clinical Speech Therapy & Fluency Care Platform

**StutterCare AI** is a modern, clinical-grade speech therapy and fluency support web application built for individuals who stutter, parents/caregivers, and licensed Speech-Language Pathologists (CCC-SLP / BCS-F). It combines evidence-informed motor-speech exercises, real-time acoustic biofeedback, forensic audio analysis, AI-assisted CBT speech counselling, and telehealth clinician booking in a clean, light-themed clinical interface.

---

## ✨ Key Features

- **Speech Practice & Real-Time Acoustic Biofeedback** — Interactive voice-guided drills covering diaphragmatic breathing, gentle phonatory onset (Easy Starts), continuous phonation, and Camperdown pacing with Web Audio API visualization and DAF/FAF support.
- **Forensic Audio ML Lab** — Upload or record speech samples for acoustic waveform inspection, pause/block detection, Camperdown severity estimation, and AI-assisted clinical impressions.
- **AI CBT Speech Counsellor** — Evidence-based Cognitive Behavioral Therapy (CBT) and Acceptance & Commitment Therapy (ACT) companion with dedicated modes for general guidance, motor technique coaching, speech anxiety relief, and real-world conversational roleplay—protected by built-in crisis detection guardrails.
- **Daily Speech Protocol & Visit Streak Tracking** — Personalized daily motor-speech checklists and a 7-day weekly rhythm tracker. Every new user starts at a `0`-day streak that automatically increments on consecutive daily visits.
- **Pediatric Playground** — Child-friendly, gamified speech fluency exercises designed for younger speakers and parent-child practice.
- **Wearable Biofeedback & Progress Analytics** — Track fluency scores, speech rate (WPM), disfluency trends, vocal stability, and completed therapy modules over time.
- **Verified SLP Telehealth Directory** — Browse Speech-Language Pathologists, inspect credentials and methodologies, and book private virtual or in-person consultations with strict user-scoped record isolation.
- **Privacy-First Architecture** — User-scoped data storage, HIPAA/DPDP Act 2023 compliance notices, data export, and zero third-party audio scraping.

---

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 18, TypeScript, Vite 6, Tailwind CSS v4, Lucide React, React Markdown |
| **Backend** | Node.js, Express, TypeScript (`tsx` in dev, `esbuild` bundle in production) |
| **AI & Speech Evaluation** | Google Gemini API (`@google/genai`), Web Audio API, Web Speech API |
| **Deployment** | Docker / Docker Compose, Vercel Serverless, Google Cloud Run |

---

## 📁 Project Structure

```text
.
├── api/                  # Serverless API entry points (Vercel)
├── public/               # Static assets & brand emblem
├── src/
│   ├── components/       # Layout (Navbar, Sidebar) and reusable UI modules
│   ├── context/          # AuthContext (user-scoped state & daily-visit streak)
│   ├── pages/            # Dashboard, Speech Practice, AI Counsellor, Forensic ML, Doctors, etc.
│   └── types.ts          # Shared TypeScript interfaces
├── server.ts             # Express API server + Vite dev middleware / static prod server
├── index.html            # Application entry HTML
├── package.json          # Scripts & dependencies
├── vercel.json           # Vercel deployment configuration
└── .env.example          # Environment variable template


##
🚀 Getting Started (Local Development)
Prerequisites
Node.js v20+ (or Bun v1.1+)
npm (or bun)
A Google Gemini API Key (optional for offline fallback mode, recommended for full AI counselling & acoustic analysis)
1. Clone the Repository
Bash
git clone https://github.com/your-username/stuttercare-ai.git
cd stuttercare-ai
2. Install Dependencies
Bash
npm install
3. Configure Environment Variables
Copy .env.example to .env:
Bash
cp .env.example .env
Edit .env and add your Gemini API key:
Env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
Get an API key from Google AI Studio. Never commit .env to GitHub.
4. Run the Development Server
Bash
Open http://localhost:3000 in your browser.
📦 Production Build
Bash
npm run build
NODE_ENV=production npm start
The app and API will be served together on http://localhost:3000.
🐳 Running with Docker
If you have Docker installed (with Dockerfile and docker-compose.yml configured in the repository):
Option 1: Docker Compose (Recommended)
Ensure .env exists (copied from .env.example with your GEMINI_API_KEY).
Build and launch the container:
Bash
docker compose up --build
Open http://localhost:3000 in your browser.
To stop the container:
Bash
docker compose down
Option 2: Docker CLI
Bash
docker build -t stuttercare-ai .
docker run -d \
  --name stuttercare-ai \
  -p 3000:3000 \
  --env-file .env \
  stuttercare-ai

⚠️ Clinical & Safety Disclaimer
StutterCare AI is an educational speech practice and behavioral support platform, not a medical device. It does not provide medical diagnoses, prescriptions, or emergency crisis intervention. Always consult a licensed Speech-Language Pathologist (SLP) or qualified healthcare professional for clinical care.
