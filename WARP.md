# Study Buddy — AI Student Assistant

Study Buddy is an AI-powered, voice-first student study assistant built for the ElevenLabs Challenge. It transforms traditional studying into an interactive conversation, helping students learn subjects like Computer Science through active recall and personalized AI coaching.

## The Problem
Most educational apps are passive — students read text or watch videos without actively engaging with the material. This leads to poor retention and lack of confidence in oral exams (vivas).

## The Solution
Study Buddy provides a "talking-first" study experience. By using ElevenLabs Conversational AI, students can talk to AI teachers about complex subjects. The AI acts as a tutor, interviewer, or coach, adapting its personality and teaching style to the student's needs.

## Key Technical Features
- **ElevenLabs Integration**: Real-time, low-latency voice sessions with specialized system prompts to enforce teaching personas.
- **Dynamic Study Modes**: Multiple session types including Viva Practice, Concept Learning, and Exam Coaching.
- **Adaptive UI**: A premium, glassmorphism-inspired interface that adjusts based on the selected study context.
- **Local Learning Memory**: Uses IndexedDB (via `idb`) to track weak topics, confidence scores, and session history entirely on the client side for privacy and speed.
- **AI Orchestration**: Leverages OpenRouter to connect with various LLMs (like Claude or GPT) for generating session summaries, identifying mistakes, and providing dynamic tutor responses.

## User Journey
1. **Dashboard Overview**: Check streaks, weak topics, and recent progress.
2. **Subject Selection**: Choose from a library of computer science and academic subjects.
3. **Session Configuration**: Pick a study mode (e.g., Viva) and a teaching style (e.g., Strict Teacher).
4. **Interactive Study**: engage in a voice-first session with the AI.
5. **Review**: Analyze mistakes and summaries to plan the next study session.

## Vision
To create a truly personalized AI companion that doesn't just give answers, but teaches how to think, helping students master subjects through the power of conversation.
