export interface StudyMode {
  id: string;
  title: string;
  description: string;
  icon: string; // emoji icon
  recommendedFor: string;
  color: string; // Tailwind gradient classes
  badge?: string; // optional badge label
}

export const STUDY_MODES: StudyMode[] = [
  {
    id: 'learn-concept',
    title: 'Learn a Concept',
    description:
      'Understand new topics from scratch with structured explanations, examples and analogies.',
    icon: '📚',
    recommendedFor: 'Exploring a new chapter or topic for the first time',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'practice-questions',
    title: 'Practice Questions',
    description:
      'Solve curated questions with AI-driven hints, feedback and progressive difficulty.',
    icon: '✏️',
    recommendedFor: 'Reinforcing understanding through active problem-solving',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'revise-weak-topics',
    title: 'Revise Weak Topics',
    description:
      'Focus on your identified weak areas with targeted revision and common misconception fixes.',
    icon: '🔁',
    recommendedFor: 'Improving on topics where you previously struggled',
    color: 'from-orange-500 to-amber-600',
    badge: 'Smart',
  },
  {
    id: 'exam-preparation',
    title: 'Exam Preparation',
    description:
      'Cover high-yield topics, important questions and exam patterns efficiently.',
    icon: '🎯',
    recommendedFor: 'Days before semester exams or competitive tests',
    color: 'from-red-500 to-rose-600',
    badge: 'Popular',
  },
  {
    id: 'viva-practice',
    title: 'Viva Practice',
    description:
      'Simulate a real viva/oral exam with rapid-fire questions and follow-up challenges.',
    icon: '🎤',
    recommendedFor: 'Preparing for oral exams, interviews and viva voce',
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'doubt-solving',
    title: 'Doubt Solving',
    description:
      'Ask any specific doubt and get a clear, step-by-step explanation from your AI teacher.',
    icon: '❓',
    recommendedFor: 'When you are stuck on a specific concept or problem',
    color: 'from-cyan-500 to-sky-600',
  },
  {
    id: 'quick-summary',
    title: 'Quick Summary',
    description:
      'Get a concise, well-structured summary of any topic — perfect for last-minute revision.',
    icon: '⚡',
    recommendedFor: 'Last-minute review or getting a high-level overview',
    color: 'from-yellow-500 to-orange-500',
    badge: 'Fast',
  },
];
