# 🗣️ StutterCare AI — AI-Powered Speech Therapy & Fluency Support

**StutterCare AI** is an AI-powered speech practice and fluency support platform designed for people who stutter, parents and caregivers, and speech-language professionals. It combines guided speech exercises, real-time acoustic feedback, AI-assisted emotional support, speech analysis, progress tracking, and clinician discovery into a modern, accessible digital experience.

The platform focuses on building confidence, supporting consistent speech practice, and helping users better understand their speech patterns through interactive tools and personalized learning experiences.

> **Our mission:** Make speech practice more accessible, supportive, engaging, and confidence-oriented.

---

## ✨ Features

### 🎙️ Guided Speech Practice & Acoustic Biofeedback
- Guided breathing exercises and diaphragmatic breathing practice.
- Gentle phonatory onset (Easy Starts).
- Continuous phonation exercises.
- Camperdown-style speech pacing practice.
- Real-time audio visualization using the Web Audio API.
- Support for Delayed Auditory Feedback (DAF) and Frequency-Altered Feedback (FAF), where implemented and supported.

### 🔬 Speech Analysis Lab
- Record or upload speech samples for analysis.
- Visualize audio waveforms and speech activity.
- Analyze speech pauses and potential disfluency patterns.
- Explore speech-rate and fluency-related metrics.
- Generate AI-assisted speech observations.
- Provide speech-analysis feedback for practice and learning.

### 🧠 AI Speech Counsellor
An AI-powered conversational companion designed to support users through speech-related challenges.

Dedicated modes include:
- **General Support:** Supportive conversations about stuttering and communication.
- **Speech Technique Coaching:** Guidance on speech practice techniques.
- **Speech Anxiety Support:** CBT- and ACT-informed coping exercises.
- **Conversation Roleplay:** Practice everyday conversations in a supportive environment.

Includes safety-oriented responses and crisis-related safeguards.

### 📅 Daily Speech Protocol
- Personalized daily speech practice routines.
- Structured practice checklists.
- Daily activity tracking.
- Weekly practice rhythm visualization.
- Consecutive-day practice streak tracking.

### 🧸 Pediatric Speech Playground
- Child-friendly speech exercises.
- Interactive and gamified practice activities.
- Encourages parent-child participation.
- Designed to make speech practice more approachable for younger users.

### 📈 Progress & Fluency Analytics
- Speech-rate tracking.
- Fluency-related practice metrics.
- Speech activity and practice history.
- Vocal stability observations.
- Therapy-module completion tracking.
- Longitudinal progress visualization.

### 👩‍⚕️ SLP Directory & Telehealth Discovery
- Explore Speech-Language Pathologists.
- Review clinician profiles and credentials.
- Discover therapy approaches and specializations.
- Support virtual and in-person consultation discovery.
- User-scoped data access and privacy-conscious records.

### 🔐 Privacy & Security
- User-scoped application data.
- Authentication and protected application routes.
- Data export capabilities.
- Privacy-conscious audio processing.
- No third-party audio scraping.

Privacy, regulatory, and clinical compliance claims depend on the actual implementation, infrastructure, policies, and operational practices.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 18, TypeScript, Vite 6 |
| Styling | Tailwind CSS v4 |
| UI & Icons | Lucide React |
| Content Rendering | React Markdown |
| Backend | Node.js, Express.js, TypeScript |
| Development Runtime | TSX |
| Production Build | esbuild |
| AI Integration | Google Gemini API, `@google/genai` |
| Audio Processing | Web Audio API |
| Speech Features | Web Speech API |
| Deployment | Docker, Docker Compose, Vercel, Google Cloud Run |

---

## 🏗️ Architecture

```text
StutterCare AI
│
├── api/                    # Serverless API endpoints
├── public/                  # Static assets and brand resources
├── src/
│   ├── components/           # Reusable UI components
│   ├── context/              # Authentication and application state
│   ├── pages/                # Application pages
│   └── types.ts              # Shared TypeScript types
│
├── server.ts                 # Express server and application serving
├── index.html                # Application entry point
├── package.json              # Dependencies and scripts
├── vercel.json               # Vercel configuration
├── .env.example              # Environment configuration template
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- Node.js v20 or higher
- npm
- Git
- Google Gemini API key (optional for supported offline or fallback modes)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/stuttercare-ai.git

cd stuttercare-ai
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file using the example configuration.

```bash
cp .env.example .env
```

Add your environment configuration:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

Obtain your API key through Google AI Studio.

**Never commit your `.env` file or expose API keys in frontend code or public repositories.**

### 4. Start the Development Server

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

> Use the actual development command configured in your `package.json`. If the project uses a different script, replace `npm run dev` accordingly.

---

## 📦 Production Build

Build the application:

```bash
npm run build
```

Start the production server:

```bash
NODE_ENV=production npm start
```

The application will be available at:

```text
http://localhost:3000
```

---

## 🐳 Docker Deployment

### Option 1: Docker Compose

Ensure Docker and Docker Compose are installed.

Configure your `.env` file, then run:

```bash
docker compose up --build
```

Access the application:

```text
http://localhost:3000
```

Stop the containers:

```bash
docker compose down
```

### Option 2: Docker CLI

Build the image:

```bash
docker build -t stuttercare-ai .
```

Run the container:

```bash
docker run -d \
  --name stuttercare-ai \
  -p 3000:3000 \
  --env-file .env \
  stuttercare-ai
```

---

## 🔒 Privacy, Safety & Clinical Disclaimer

StutterCare AI is intended for educational, speech-practice, and supportive purposes. It is not a substitute for individualized assessment, diagnosis, treatment, or professional care from a qualified Speech-Language Pathologist or healthcare professional.

AI-generated speech observations are not clinical diagnoses. Speech metrics and acoustic measurements should not be interpreted as definitive indicators of stuttering severity, treatment outcomes, or clinical status without appropriate professional context.

The application is not an emergency service or a medical device unless independently validated, regulated, and authorized for such use.

Users experiencing a crisis should contact appropriate local emergency services or qualified crisis-support professionals.

---

## 🌱 Vision

We envision a future where people who stutter have access to supportive, personalized, and engaging speech-practice tools without feeling judged or pressured to speak perfectly.

**StutterCare AI is built around practice, progress, communication, and confidence — not perfection.**

---

<p align="center">
  Made with ❤️ to support more confident communication.
</p>
