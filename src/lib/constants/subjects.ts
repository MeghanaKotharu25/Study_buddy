export type DifficultyLevel = 'Beginner Friendly' | 'Intermediate' | 'Advanced';

export interface Subject {
  id: string;
  name: string;
  emoji: string;
  description: string;
  difficulty: DifficultyLevel;
  topics: string[];
  color: string; // Tailwind gradient classes
}

export const SUBJECTS: Subject[] = [
  {
    id: 'data-structures',
    name: 'Data Structures',
    emoji: '🌳',
    description: 'Arrays, trees, graphs, heaps and algorithm complexity.',
    difficulty: 'Intermediate',
    topics: ['Arrays', 'Linked Lists', 'Trees', 'Graphs', 'Heaps', 'Hashing'],
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'operating-systems',
    name: 'Operating Systems',
    emoji: '🖥️',
    description: 'Process management, memory, scheduling, and concurrency.',
    difficulty: 'Intermediate',
    topics: ['Processes', 'Threads', 'Scheduling', 'Memory', 'File Systems'],
    color: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'dbms',
    name: 'DBMS',
    emoji: '🗄️',
    description: 'Relational models, SQL, normalization, and transactions.',
    difficulty: 'Intermediate',
    topics: ['SQL', 'Normalization', 'Transactions', 'Indexing', 'ER Model'],
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 'computer-networks',
    name: 'Computer Networks',
    emoji: '🌐',
    description: 'OSI model, TCP/IP, routing, and network security.',
    difficulty: 'Intermediate',
    topics: ['OSI Model', 'TCP/IP', 'Routing', 'DNS', 'HTTP', 'Security'],
    color: 'from-cyan-500 to-sky-500',
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    emoji: '🤖',
    description: 'Supervised, unsupervised learning, neural networks and more.',
    difficulty: 'Advanced',
    topics: ['Regression', 'Classification', 'Clustering', 'Neural Nets', 'Evaluation'],
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    emoji: '🧠',
    description: 'Search algorithms, knowledge representation, and planning.',
    difficulty: 'Advanced',
    topics: ['Search', 'CSP', 'Logic', 'Planning', 'Agents', 'NLP'],
    color: 'from-fuchsia-500 to-pink-500',
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    emoji: '📐',
    description: 'Discrete math, calculus, linear algebra and probability.',
    difficulty: 'Intermediate',
    topics: ['Calculus', 'Linear Algebra', 'Probability', 'Discrete Math'],
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'aptitude',
    name: 'Aptitude',
    emoji: '⚡',
    description: 'Quantitative aptitude, logical reasoning and verbal ability.',
    difficulty: 'Beginner Friendly',
    topics: ['Arithmetic', 'Algebra', 'Reasoning', 'Data Interpretation'],
    color: 'from-yellow-500 to-amber-500',
  },
  {
    id: 'programming',
    name: 'Programming',
    emoji: '💻',
    description: 'Core programming concepts, OOP, design patterns and debugging.',
    difficulty: 'Beginner Friendly',
    topics: ['OOP', 'Functions', 'Recursion', 'Design Patterns', 'Debugging'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    emoji: '🌍',
    description: 'HTML, CSS, JavaScript, React, APIs and deployment.',
    difficulty: 'Beginner Friendly',
    topics: ['HTML/CSS', 'JavaScript', 'React', 'APIs', 'Deployment'],
    color: 'from-orange-500 to-red-500',
  },
];

export const DIFFICULTY_COLORS: Record<DifficultyLevel, string> = {
  'Beginner Friendly': 'bg-green-500/20 text-green-400 border-green-500/30',
  Intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Advanced: 'bg-red-500/20 text-red-400 border-red-500/30',
};
