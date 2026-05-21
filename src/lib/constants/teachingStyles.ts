export interface TeachingStyle {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  tone: string;
  bestFor: string;
  promptHint: string;
  traits: string[]; // emoji traits for UI
  avatarBg: string; // Tailwind gradient classes
}

export const TEACHING_STYLES: TeachingStyle[] = [
  {
    id: 'strict-teacher',
    name: 'Strict Teacher',
    subtitle: 'Direct & Disciplined',
    description:
      'Points out mistakes clearly, holds you accountable and keeps sessions focused. No sugar-coating.',
    tone: 'Formal, precise, corrective',
    bestFor: 'Exam discipline, accountability and building rigor',
    promptHint:
      'Be direct and formal. Point out any conceptual errors clearly. Hold the student accountable. Keep them focused.',
    traits: ['📏', '✅'],
    avatarBg: 'from-slate-500 to-gray-600',
  },
  {
    id: 'friendly-mentor',
    name: 'Friendly Mentor',
    subtitle: 'Warm & Supportive',
    description:
      'Patient, encouraging and beginner-friendly. Celebrates small wins and makes learning feel safe.',
    tone: 'Casual, warm, encouraging',
    bestFor: 'Nervous beginners, low confidence students, learning new subjects',
    promptHint:
      'Be warm and supportive. Celebrate small wins. Explain patiently and make the student feel comfortable asking doubts.',
    traits: ['🤝', '💛'],
    avatarBg: 'from-yellow-400 to-orange-400',
  },
  {
    id: 'exam-focused-coach',
    name: 'Exam-Focused Coach',
    subtitle: 'Marks-Driven & Strategic',
    description:
      'Prioritises high-yield topics, important questions and exam patterns. Gives concise, mark-ready answers.',
    tone: 'Strategic, concise, marks-oriented',
    bestFor: 'Semester exams, competitive exam prep, time-constrained revision',
    promptHint:
      'Focus on marks-relevant content. Cover frequently asked exam questions. Give concise, point-format answers where appropriate.',
    traits: ['📊', '🏆'],
    avatarBg: 'from-red-500 to-rose-500',
  },
  {
    id: 'conceptual-explainer',
    name: 'Conceptual Explainer',
    subtitle: 'First-Principles Thinker',
    description:
      'Breaks every topic down from fundamentals. Uses real-world analogies and examples for deep understanding.',
    tone: 'Thoughtful, analytical, example-rich',
    bestFor: 'Building strong conceptual foundations and deep understanding',
    promptHint:
      'Explain from first principles. Use real-world analogies and examples. Ensure the student truly understands the "why" behind every concept.',
    traits: ['🔍', '💡'],
    avatarBg: 'from-indigo-500 to-violet-500',
  },
  {
    id: 'viva-interviewer',
    name: 'Viva Interviewer',
    subtitle: 'Rapid-Fire & Probing',
    description:
      'Asks rapid questions, follows up relentlessly and challenges clarity. Simulates a real oral exam environment.',
    tone: 'Inquisitive, challenging, fast-paced',
    bestFor: 'Oral exams, viva voce, technical interviews',
    promptHint:
      'Ask rapid questions one at a time. Follow up with deeper probing questions. Challenge vague answers and check the student\'s clarity and depth.',
    traits: ['🎤', '⚡'],
    avatarBg: 'from-purple-500 to-fuchsia-500',
  },
];
