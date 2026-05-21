export type DifficultyLevel = 'Beginner Friendly' | 'Intermediate' | 'Advanced';

export interface Resource {
  title: string;
  url: string;
  type: 'course' | 'book' | 'paper' | 'discussion' | 'tool';
}

export interface Subject {
  id: string;
  name: string;
  emoji: string;
  description: string;
  difficulty: DifficultyLevel;
  topics: string[];
  color: string; // Tailwind gradient classes
  resources?: Resource[];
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
    resources: [
      { title: 'MIT 6.006: Introduction to Algorithms', url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/', type: 'course' },
      { title: 'BaseCS by Vaidehi Joshi', url: 'https://medium.com/basecs', type: 'discussion' }
    ]
  },
  {
    id: 'operating-systems',
    name: 'Operating Systems',
    emoji: '🖥️',
    description: 'Process management, memory, scheduling, and concurrency.',
    difficulty: 'Intermediate',
    topics: ['Processes', 'Threads', 'Scheduling', 'Memory', 'File Systems'],
    color: 'from-blue-500 to-indigo-500',
    resources: [
      { title: 'OSTEP: Operating Systems - Three Easy Pieces', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', type: 'book' },
      { title: 'MIT 6.828: Operating System Engineering', url: 'https://pdos.csail.mit.edu/6.828/', type: 'course' }
    ]
  },
  {
    id: 'dbms',
    name: 'DBMS',
    emoji: '🗄️',
    description: 'Relational models, SQL, normalization, and transactions.',
    difficulty: 'Intermediate',
    topics: ['SQL', 'Normalization', 'Transactions', 'Indexing', 'ER Model'],
    color: 'from-violet-500 to-purple-500',
    resources: [
      { title: 'CMU 15-445/645 Intro to Database Systems', url: 'https://15445.courses.cs.cmu.edu/', type: 'course' },
      { title: 'Use the Index, Luke!', url: 'https://use-the-index-luke.com/', type: 'book' }
    ]
  },
  {
    id: 'computer-networks',
    name: 'Computer Networks',
    emoji: '🌐',
    description: 'OSI model, TCP/IP, routing, and network security.',
    difficulty: 'Intermediate',
    topics: ['OSI Model', 'TCP/IP', 'Routing', 'DNS', 'HTTP', 'Security'],
    color: 'from-cyan-500 to-sky-500',
    resources: [
      { title: 'Computer Networking: a Top-Down Approach', url: 'http://gaia.cs.umass.edu/kurose_ross/', type: 'book' },
      { title: 'Stanford CS144: Introduction to Computer Networking', url: 'https://cs144.github.io/', type: 'course' }
    ]
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    emoji: '🤖',
    description: 'Supervised, unsupervised learning, neural networks and more.',
    difficulty: 'Advanced',
    topics: ['Regression', 'Classification', 'Clustering', 'Neural Nets', 'Evaluation'],
    color: 'from-pink-500 to-rose-500',
    resources: [
      { title: 'Stanford CS229: Machine Learning', url: 'https://cs229.stanford.edu/', type: 'course' },
      { title: 'The Elements of Statistical Learning', url: 'https://hastie.su.domains/ElemStatLearn/', type: 'book' },
      { title: 'Attention Is All You Need (Transformer Paper)', url: 'https://arxiv.org/abs/1706.03762', type: 'paper' }
    ]
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    emoji: '🧠',
    description: 'Search algorithms, knowledge representation, and planning.',
    difficulty: 'Advanced',
    topics: ['Search', 'CSP', 'Logic', 'Planning', 'Agents', 'NLP'],
    color: 'from-fuchsia-500 to-pink-500',
    resources: [
      { title: 'Berkeley CS188: Intro to AI', url: 'https://inst.eecs.berkeley.edu/~cs188/', type: 'course' },
      { title: 'AI: A Modern Approach', url: 'http://aima.cs.berkeley.edu/', type: 'book' }
    ]
  },
  {
    id: 'linear-algebra',
    name: 'Linear Algebra',
    emoji: '📈',
    description: 'Vectors, matrices, eigenvalues, and linear transformations from the basics.',
    difficulty: 'Beginner Friendly',
    topics: ['Vectors', 'Matrices', 'Systems of Equations', 'Eigenvalues', 'Transformations'],
    color: 'from-orange-400 to-red-500',
    resources: [
      { title: '3Blue1Brown: Essence of Linear Algebra', url: 'https://www.3blue1brown.com/topics/linear-algebra', type: 'course' },
      { title: 'MIT 18.06: Linear Algebra (Gilbert Strang)', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/', type: 'course' },
      { title: 'Linear Algebra Done Right (Sheldon Axler)', url: 'https://linear.axler.net/', type: 'book' },
      { title: 'Immersive Math (Interactive Linear Algebra)', url: 'http://immersivemath.com/ila/index.html', type: 'tool' }
    ]
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    emoji: '📐',
    description: 'Discrete math, calculus, linear algebra and probability.',
    difficulty: 'Intermediate',
    topics: ['Calculus', 'Linear Algebra', 'Probability', 'Discrete Math'],
    color: 'from-amber-500 to-orange-500',
    resources: [
      { title: 'Khan Academy Math', url: 'https://www.khanacademy.org/math', type: 'course' },
      { title: 'Paul\'s Online Math Notes', url: 'https://tutorial.math.lamar.edu/', type: 'tool' }
    ]
  },
  {
    id: 'aptitude',
    name: 'Aptitude',
    emoji: '⚡',
    description: 'Quantitative aptitude, logical reasoning and verbal ability.',
    difficulty: 'Beginner Friendly',
    topics: ['Arithmetic', 'Algebra', 'Reasoning', 'Data Interpretation'],
    color: 'from-yellow-500 to-amber-500',
    resources: [
      { title: 'IndiaBIX Aptitude Questions', url: 'https://www.indiabix.com/', type: 'tool' },
      { title: 'Khan Academy SAT Practice', url: 'https://www.khanacademy.org/test-prep/sat', type: 'course' }
    ]
  },
  {
    id: 'programming',
    name: 'Programming',
    emoji: '💻',
    description: 'Core programming concepts, OOP, design patterns and debugging.',
    difficulty: 'Beginner Friendly',
    topics: ['OOP', 'Functions', 'Recursion', 'Design Patterns', 'Debugging'],
    color: 'from-green-500 to-emerald-500',
    resources: [
      { title: 'CS50: Introduction to Computer Science', url: 'https://cs50.harvard.edu/x/', type: 'course' },
      { title: 'Refactoring Guru: Design Patterns', url: 'https://refactoring.guru/design-patterns', type: 'book' }
    ]
  },
  {
    id: 'web-development',
    name: 'Web Development',
    emoji: '🌍',
    description: 'HTML, CSS, JavaScript, React, APIs and deployment.',
    difficulty: 'Beginner Friendly',
    topics: ['HTML/CSS', 'JavaScript', 'React', 'APIs', 'Deployment'],
    color: 'from-orange-500 to-red-500',
    resources: [
      { title: 'The Odin Project', url: 'https://www.theodinproject.com/', type: 'course' },
      { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/', type: 'tool' }
    ]
  },
];

export const DIFFICULTY_COLORS: Record<DifficultyLevel, string> = {
  'Beginner Friendly': 'bg-green-500/20 text-green-400 border-green-500/30',
  Intermediate: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Advanced: 'bg-red-500/20 text-red-400 border-red-500/30',
};
