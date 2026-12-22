/**
 * Central content configuration for Shaurya Gupta's portfolio.
 * All text on the site comes from this file.
 */

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Systems' | 'AI / ML' | 'Interactive Web' | 'Open Source';
  year: string;
  status: 'Live' | 'In Progress' | 'Completed';
  summary: string;
  description: string;
  technologies: string[];
  contribution: string;
  challenges: string[];
  outcomeNote: string;
  liveUrl?: string;
  githubUrl?: string;
  visualTheme: 'telemetry' | 'neural' | 'shader' | 'compiler' | 'playground';
  accent: string;
}

export interface StackCategory {
  id: string;
  label: string;
  description: string;
  items: {
    name: string;
    role: string;
    context: string;
    x: number;
    y: number;
  }[];
  connections: [number, number][];
}

export interface JourneyMilestone {
  period: string;
  title: string;
  organization: string;
  type: 'Education' | 'Building' | 'Exploration';
  summary: string;
  highlights: string[];
  placeholder?: boolean;
}

export interface LabExperiment {
  id: string;
  title: string;
  domain: string;
  status: 'Active Study' | 'Prototype' | 'Reading Notes';
  summary: string;
  focusAreas: string[];
  visual: 'wave' | 'graph' | 'physics' | 'tokens';
  note: string;
}

export const PROFILE = {
  name: 'Shaurya Gupta',
  monogram: 'SG',
  role: 'B.Tech CSE (AI/ML) Student',
  location: 'Bangalore, India',
  availability: 'Learning and building. Email is the fastest way to reach me.',
  headlineLine1: 'I turn what I’m learning',
  headlineLine2: 'into small projects',
  headlineLine3: 'that run.',
  heroIntro:
    'First-year CSE (AI/ML) student at Newton School of Technology in Bangalore. I build small projects, and I can explain every part of them.',
  aboutLead: 'I learn by building things I can click, run and explain.',
  aboutParagraphs: [
    'I’m a first-year B.Tech CSE (AI/ML) student at Newton School of Technology, Bangalore. Alongside my projects, I’m working through Python, mathematics, operating systems, networks and Git.',
    'Each project starts as something I want to understand, then becomes something that runs: a study dashboard for a whole course, an explainer for how a prompt becomes a reply, and a 2D arcade game I’m building now.',
    'I want to be an engineer at a product company, so I’m building one real project at a time and learning to explain every part of it.',
  ],
  pillars: [
    {
      title: 'Learning the Fundamentals',
      detail: 'Python at beginner level, plus how operating systems, networks and compilers work.',
    },
    {
      title: 'Applied AI',
      detail: 'How perceptrons and large language models work, and trying local coding models such as Qwen 3.5 9B with Ollama.',
    },
    {
      title: 'Web Projects',
      detail: 'HTML, CSS and JavaScript for single-page tools such as my study dashboard.',
    },
  ],
  contact: {
    email: 'sgshauryagupta2000@gmail.com',
    github: 'https://github.com/Shaurya818',
    linkedin: 'https://www.linkedin.com/in/shaurya-gupta-5b6586395/',
    note: 'Email is the fastest way to reach me.',
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'snai-study-dashboard',
    title: 'SNAI Study Dashboard',
    category: 'Interactive Web',
    year: '2026',
    status: 'Live',
    summary:
      'One place to revise a whole course: 33 modules with notes, flashcards, a quiz and an exam mode.',
    description:
      'A study app built from the lecture slides. It has 33 modules with notes, flashcards, a quiz, an exam mode, a CPU scheduling calculator, a chmod calculator and a terminal cheat sheet. I kept the wording of the slides, so what I study matches what we’re taught.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    contribution:
      'I chose the modules, set the content rule (the slides are the source, and gaps are marked instead of invented), and added each new lecture part by part.',
    challenges: [
      'Keeping the notes faithful to the slides: when a slide had no content, I marked it as not provided instead of filling it in.',
      'Growing the app to 33 modules on top of my customised copy without rebuilding it each time.',
    ],
    outcomeNote: 'Live on Vercel.',
    liveUrl: 'https://snaistudydashboard.vercel.app/',
    visualTheme: 'telemetry',
    accent: '#C8B084',
  },
  {
    id: 'llm-pipeline-explorer',
    title: 'LLM Pipeline Explorer',
    category: 'AI / ML',
    year: '2026',
    status: 'Live',
    summary:
      'A teaching page that walks through what happens between typing a prompt and reading a reply.',
    description:
      'A page that explains, one clickable step at a time, what happens between typing a prompt and reading a reply. It is a single HTML file with no frameworks and no backend, and every section has a plain-language comment that explains what the code does.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    contribution:
      'I set the build rules (one file, no frameworks, no backend, beginner-friendly comments) and built it one step at a time.',
    challenges: [
      'Keeping everything in one HTML file with no frameworks or backend.',
      'Writing a plain-language comment above every section so a beginner can follow the code.',
    ],
    outcomeNote: 'Live on Vercel.',
    liveUrl: 'https://llmpipeline-tau.vercel.app/',
    visualTheme: 'neural',
    accent: '#B9C0CE',
  },
  {
    id: 'llm-playground',
    title: 'LLM Playground',
    category: 'AI / ML',
    year: '2026',
    status: 'Live',
    summary:
      'A single-file browser playground for testing live Groq models with streaming chat, controls, and inspectable requests.',
    description:
      'A dark-themed three-column LLM playground that runs in the browser with no backend server. It loads models directly from the Groq OpenAI-compatible API, streams Markdown replies, lets you tune parameters like temperature, inspect the raw request sent and model thinking, toggle web search sources, and view or copy the code.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Groq API', 'Vercel'],
    contribution:
      'I built it as a single self-contained HTML file with plain-language comments above each section, connecting directly to Groq’s /models and /chat/completions endpoints using the visitor’s own API key.',
    challenges: [
      'Keeping the entire three-column playground—streaming replies, Markdown rendering, request inspector, thinking panel, and code viewer—inside one HTML file with no backend.',
      'Handling user-supplied API keys cleanly in the browser with an optional remember-key setting and a one-click clear button.',
    ],
    outcomeNote: 'Live on Vercel. Bring your own Groq API key to send live prompts.',
    liveUrl: 'https://llm-playground-omega-eight.vercel.app/',
    visualTheme: 'playground',
    accent: '#C8B084',
  },
  {
    id: 'neon-frontier',
    title: 'Neon Frontier',
    category: 'Interactive Web',
    year: '2026',
    status: 'In Progress',
    summary:
      'A 2D sci-fi arcade survival shooter in a neon-lit future, built in modular JavaScript.',
    description:
      'A 2D arcade survival shooter. You fight off waves of enemies and bosses, collect power-ups and upgrades, and adapt as the difficulty climbs. It is written in modular JavaScript, with separate systems for gameplay, enemy spawning, collision detection, particles, upgrades and game management.',
    technologies: ['JavaScript', 'Qwen 3.5 9B (local model)'],
    contribution:
      'I’m building the core gameplay systems first. I use a local coding model, Qwen 3.5 9B, as a pair programmer: it writes first drafts, and I read, run and fix them.',
    challenges: [
      'Splitting the game into separate systems for gameplay, spawning, collisions, particles, upgrades and game management.',
      'Reviewing, running and fixing the code that a local model drafts.',
    ],
    outcomeNote: 'In development. No live link yet. The focus is on getting the core gameplay solid before adding features.',
    visualTheme: 'shader',
    accent: '#9CA8BA',
  },
  {
    id: 'open-source-practice',
    title: 'Open-Source Practice',
    category: 'Open Source',
    year: 'Dec 2026',
    status: 'Completed',
    summary:
      'Five rounds of small, checked contributions to a Python learning repository, each with evidence from my own machine.',
    description:
      'Five tasks on nst-org/exercism-python. I explained a code snippet, verified a claim about bitwise operators by running it, found a gap in the docs about raising exceptions, clarified a confusing test name, and fixed an FTT/FFT typo. Each one was a small change on its own branch, submitted as a pull request with the commands and output I ran.',
    technologies: ['Python', 'Git', 'GitHub', 'unittest'],
    contribution:
      'For every round I read the file, ran the code or tests myself, made the smallest change that fixed the problem, and wrote up the evidence in a markdown file.',
    challenges: [
      'Keeping each change small enough to verify, from a one-line comment to a one-word typo fix.',
      'Checking that every pull request held only the files it should, with real content in them.',
    ],
    outcomeNote: 'All five rounds completed. See the repository for the pull requests.',
    githubUrl: 'https://github.com/nst-org/exercism-python',
    visualTheme: 'compiler',
    accent: '#B9C0CE',
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    description:
      'The languages I work with right now. Python is at beginner level, and JavaScript is what my projects are built in.',
    items: [
      { name: 'Python', role: 'Learning', context: 'Beginner level, used in coursework', x: 50, y: 26 },
      { name: 'JavaScript', role: 'Projects', context: 'Dashboards, explorer and game', x: 24, y: 50 },
      { name: 'HTML', role: 'Structure', context: 'Single-page tools', x: 76, y: 50 },
      { name: 'CSS', role: 'Styling', context: 'Layout and themes', x: 50, y: 76 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 3],
    ],
  },
  {
    id: 'frontend',
    label: 'Web Projects',
    description:
      'The kinds of things I build on the web, and where they run.',
    items: [
      { name: 'Single-page tools', role: 'Apps', context: 'Study dashboard, LLM explorer', x: 50, y: 28 },
      { name: 'Game systems', role: 'Neon Frontier', context: 'Modular JavaScript', x: 24, y: 62 },
      { name: 'Vercel', role: 'Hosting', context: 'Live links for my projects', x: 76, y: 62 },
    ],
    connections: [
      [0, 1],
      [0, 2],
    ],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    description:
      'What I’m studying and trying in AI, from how a neuron learns to running a model on my own machine.',
    items: [
      { name: 'Perceptron', role: 'Fundamentals', context: 'How a neuron learns from errors', x: 50, y: 26 },
      { name: 'LLM basics', role: 'Pipeline', context: 'From prompt to reply', x: 24, y: 50 },
      { name: 'Local models', role: 'Tooling', context: 'Qwen 3.5 9B with Ollama', x: 76, y: 50 },
      { name: 'Prompting', role: 'Practice', context: 'Asking for one feature at a time', x: 50, y: 76 },
    ],
    connections: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 3],
    ],
  },
  {
    id: 'tools',
    label: 'Systems & Tools',
    description:
      'The tools I use to build, version and ship my work.',
    items: [
      { name: 'Git & GitHub', role: 'Workflow', context: 'Branches and pull requests', x: 50, y: 26 },
      { name: 'VS Code', role: 'Editor', context: 'Daily coding', x: 24, y: 50 },
      { name: 'Terminal', role: 'Shell', context: 'Filesystem, PATH and chmod', x: 76, y: 50 },
      { name: 'Ollama', role: 'Local models', context: 'Running Qwen 3.5 9B', x: 50, y: 76 },
    ],
    connections: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
    ],
  },
];

export const JOURNEY: JourneyMilestone[] = [
  {
    period: '2026 to present',
    title: 'B.Tech in Computer Science (AI/ML)',
    organization: 'Newton School of Technology, Bangalore (S-VYASA University)',
    type: 'Education',
    summary:
      'First-year student working through programming, mathematics and computer systems, with a focus on AI and ML.',
    highlights: [
      'Courses so far include Python programming, mathematics, and a systems and AI course covering operating systems, networks, Git and how AI works.',
    ],
  },
  {
    period: '2026',
    title: 'Study Dashboard and LLM Pipeline Explorer',
    organization: 'Personal projects',
    type: 'Building',
    summary:
      'Built two live web projects: a 33-module study app for a whole course and a page that explains how a prompt becomes a reply.',
    highlights: [
      'Both are single-page tools hosted on Vercel.',
      'I kept the course notes faithful to the lecture slides and marked gaps instead of inventing content.',
    ],
  },
  {
    period: 'December 2026',
    title: 'Round 1: Explained a code snippet',
    organization: 'nst-org/exercism-python on GitHub',
    type: 'Building',
    summary:
      'Explained what the Raindrops dictionary solution in the Python exercises is for, who uses it, its main parts and how to run it.',
    highlights: [
      'Quoted one line of the file to support each answer.',
      'Ran the function myself: 15 gave \'PlingPlang\' and 8 gave \'8\'.',
    ],
  },
  {
    period: 'December 2026',
    title: 'Round 2: Verified a claim by running it',
    organization: 'nst-org/exercism-python on GitHub',
    type: 'Building',
    summary:
      'Tested a claim in the bitwise operators guide: that AND (&) and shift (<<) can read the individual bits of a number.',
    highlights: [
      'Checked the number 5, which is 0101 in binary, and got True, False, True, False for bits 0 to 3.',
      'The claim held.',
    ],
  },
  {
    period: 'December 2026',
    title: 'Round 3: Found a gap in the docs',
    organization: 'nst-org/exercism-python on GitHub',
    type: 'Building',
    summary:
      'Found a limit in the guide on raise: it never says that only an exception can be raised.',
    highlights: [
      'Raising a plain string gave a TypeError: exceptions must derive from BaseException.',
      'A bare raise with nothing to re-raise gave a RuntimeError.',
    ],
  },
  {
    period: 'December 2026',
    title: 'Round 4: Clarified a confusing test',
    organization: 'nst-org/exercism-python on GitHub',
    type: 'Building',
    summary:
      'Fixed a confusing test name in the flatten-array tests: test_flattens_a_nested_array actually checks empty lists nested inside each other.',
    highlights: [
      'Added a one-line comment above the test, a change of 1 insertion.',
      'All 11 tests still pass against the example solution.',
    ],
  },
  {
    period: 'December 2026',
    title: 'Round 5: Fixed a typo',
    organization: 'nst-org/exercism-python on GitHub',
    type: 'Building',
    summary:
      'Fixed a typo in the complex numbers guide: it said FTT where the rest of the file says FFT, the Fast Fourier Transform.',
    highlights: [
      'Changed one word, a diff of 1 insertion and 1 deletion.',
      'A search for the wrong spelling now finds nothing.',
    ],
  },
  {
    period: 'In progress',
    title: 'Neon Frontier',
    organization: 'Personal project',
    type: 'Exploration',
    summary:
      'A 2D arcade survival shooter in modular JavaScript, built with a local coding model as a pair programmer.',
    highlights: [
      'Building the core gameplay systems first: gameplay, spawning, collisions, particles and upgrades.',
    ],
  },
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'perceptron',
    title: 'How a Perceptron Learns',
    domain: 'AI Fundamentals',
    status: 'Reading Notes',
    summary:
      'Studying how a single neuron weighs its inputs, applies a threshold and adjusts its weights when it makes a mistake.',
    focusAreas: ['Weights and bias', 'Threshold activation', 'Learning from errors'],
    visual: 'graph',
    note: 'Notes from the AI lectures and the perceptron paper, now part of my study dashboard.',
  },
  {
    id: 'llm-pipeline',
    title: 'From Prompt to Reply',
    domain: 'LLM Basics',
    status: 'Prototype',
    summary:
      'Breaking down what happens between a typed prompt and a generated reply, one step at a time.',
    focusAreas: ['Tokens', 'Model layers', 'Choosing the next word'],
    visual: 'tokens',
    note: 'Built as the LLM Pipeline Explorer, one clickable step at a time.',
  },
  {
    id: 'local-models',
    title: 'Local Coding Models',
    domain: 'AI Tooling',
    status: 'Active Study',
    summary:
      'Trying Qwen 3.5 9B on my own machine as a pair programmer for Neon Frontier. It drafts the code, and I review, run and fix it.',
    focusAreas: ['Asking for one feature at a time', 'Reviewing generated code', 'Testing before keeping it'],
    visual: 'wave',
    note: 'Early experiments. I’m still learning what works well.',
  },
  {
    id: 'systems-basics',
    title: 'How Computers Run Programs',
    domain: 'Computer Systems',
    status: 'Reading Notes',
    summary:
      'Learning how the filesystem and PATH, processes, compiled and interpreted languages, Git and networks fit together.',
    focusAreas: ['Filesystem and PATH', 'Compiled vs interpreted', 'Git and networks'],
    visual: 'physics',
    note: 'These lectures became modules in my study dashboard.',
  },
];
