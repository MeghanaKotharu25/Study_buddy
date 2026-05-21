# Study Buddy

**Study Buddy** is an AI-powered, voice-first student study assistant that helps users learn subjects, revise topics, and prepare for exams through interactive conversations. It combines live voice interaction, adaptive teaching styles, exam-focused coaching, and detailed progress analytics into a premium student experience.

Built for the next generation of learners, Study Buddy focuses on active recall and conversational learning — helping you master complex concepts by talking through them.

---

## Why Study Buddy?

Traditional studying is often passive — reading textbooks or watching videos. Study Buddy makes learning active.

The goal is simple: help students become masters of their subjects by letting them practice realistic scenarios (like oral exams/vivas) with AI teachers that remember their progress, identify weak areas, and adapt their teaching style to match the student's needs.

---

## Core Features

### Voice-first AI Tutoring

- Real-time voice study sessions using ElevenLabs Conversational AI
- Microphone-based active recall practice
- AI teacher voice responses with subject-specific accents
- Adaptive teaching styles (Strict Teacher, Friendly Mentor, etc.)
- Voice overlay with live session UI

### Smart Study Modes

- **Learn a Concept**: Structured explanations with examples and analogies
- **Exam Preparation**: Focus on high-yield topics and exam patterns
- **Viva Practice**: Rapid-fire Q&A to prepare for oral exams
- **Doubt Solving**: Instant, clear answers to specific questions
- **Quick Summary**: Concise overviews for last-minute revision

### Adaptive Teaching Styles

Users can choose different teaching approaches, including:

- **Strict Teacher**: Focused on accuracy, discipline, and rigorous questioning
- **Friendly Mentor**: Encouraging, supportive, and great for building confidence
- **Conceptual Explainer**: Breaks down complex topics into simple, relatable parts
- **Exam-Focused Coach**: Direct, concise, and focused on marks and efficiency
- **Viva Interviewer**: Simulates a high-pressure oral exam environment

### Comprehensive Subject Coverage

- Computer Science (Data Structures, OS, DBMS, Networks)
- Engineering subjects
- Academic disciplines
- Dynamic UI support for different learning contexts

### Session Memory and Progress Analytics

Study Buddy tracks useful learning signals to help you improve:

- Study history and session duration
- Weak topics and common misconceptions
- Concept mastery levels
- Confidence scores across subjects
- Detailed session summaries
- Streak tracking and achievement systems

### Authentication

- Supabase-based login and signup
- Persistent authenticated profiles
- Progress syncing across sessions

---

## Tech Stack

### Frontend

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion (Animations)
- Lucide React (Icons)

### AI and Voice

- ElevenLabs Conversational AI
- OpenRouter API (LLM Inference)
- Multi-model fallback logic
- Adaptive prompt engineering

### Backend and Storage

- Next.js API routes
- Supabase Authentication
- IndexedDB via `idb` for local session persistence
- Supabase for cloud sync (planned)

---

## Project Structure

```bash
src/
├── app/
│   ├── api/
│   │   ├── chat/           # AI tutor text responses
│   │   ├── prompt/         # Dynamic teaching style prompts
│   │   ├── summary/        # Session summaries and analysis
│   │   ├── translate/      # Content explanation/translation
│   │   └── translate-ui/   # UI label management
│   ├── subjects/           # Subject selection flow
│   ├── study-mode/         # Study mode configuration
│   ├── teaching-style/     # AI persona selection
│   ├── dashboard/          # Student progress dashboard
│   ├── learn/              # Main interactive study session
│   ├── login/              # Login page
│   ├── signup/             # Signup page
│   ├── profile/            # User profile settings
│   └── community/          # Student community (stub)
├── components/             # Reusable UI components (Header, Cards, etc.)
├── constants/              # App configuration (subjects, modes, styles)
├── hooks/                  # Custom React hooks
├── lib/
│   ├── memory/             # Local storage & session management
│   ├── openrouter/         # AI model orchestration
│   └── supabase/           # Backend client
└── styles/                 # Global CSS and themes
```

---

## How It Works

1. **Select a Subject**: Choose the area you want to master.
2. **Pick a Mode**: Decide if you want to learn, revise, or practice for a viva.
3. **Choose a Style**: Select the AI teacher persona that fits your mood.
4. **Interactive Session**: Start a voice or text session. The AI adapts to your level and provides real-time feedback.
5. **Track Progress**: After the session, view your dashboard to see mastered topics and areas needing revision.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Mrudula-itsjuzme/Study_buddy.git
cd Study_buddy
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

OPENROUTER_API_KEY=your_openrouter_api_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000

NEXT_PUBLIC_ELEVENLABS_AGENT_ID=your_elevenlabs_agent_id
ELEVENLABS_API_KEY=your_elevenlabs_api_key
```

### 4. Run the development server

```bash
npm run dev
```

---

## Author

Built by **Pedamallu Sai Mrudula**.

GitHub: [@Mrudula-itsjuzme](https://github.com/Mrudula-itsjuzme)

---

## License

This project is currently intended for educational and experimental use.
