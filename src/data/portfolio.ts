export type SkillCategory = 'all' | 'languages' | 'web' | 'tooling';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  focus: string;
  iconKey: 'coffee' | 'cpu' | 'terminal' | 'code' | 'layout' | 'palette' | 'git-branch' | 'folder-git';
}

export interface WorkflowStep {
  step: string;
  title: string;
  actor: string;
  summary: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  context: string;
  status: string;
  summary: string;
  problemStatement: string;
  solutionOverview: string;
  features: string[];
  stack: string[];
  workflow: WorkflowStep[];
  architectureNotes: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  score: string;
  recognition: string;
  description: string;
  credentialUrl: string;
}

export const PROFILE = {
  name: 'Sanjay S.',
  role: 'Software & Web Developer',
  degree: 'B.E. Computer Science & Engineering Student',
  email: 'sanjay.cse29@gmail.com',
  location: 'Chennai, Tamil Nadu, India',
  githubUrl: 'https://github.com/sanjay-s-08',
  linkedinUrl: 'https://www.linkedin.com/in/sanjay-s-49b082380',
  headline: 'Building practical web software and data-driven tools.',
  summary:
    'B.E. Computer Science and Engineering student at Sathyabama Institute of Science and Technology, focused on structured programming, responsive web engineering, and applied data science.',
  aboutBio:
    "I'm Sanjay S., a Computer Science and Engineering undergraduate passionate about programming, web development, and solving real-world coordination problems through clean software. I enjoy taking ideas from initial architecture to functional interfaces while continuously expanding my foundations in algorithms and data science.",
  education: {
    period: '2025 – 2029',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Sathyabama Institute of Science and Technology',
    location: 'Chennai, Tamil Nadu, India',
    focusAreas: [
      'Data Structures & Object-Oriented Programming',
      'Web Application Architecture',
      'Python & Applied Data Science',
      'Collaborative Version Control Workflows',
    ],
  },
};

export const HERO_HIGHLIGHTS = [
  {
    value: '2025 – 2029',
    label: 'B.E. CSE · Sathyabama Institute',
  },
  {
    value: 'SIH Entry',
    label: 'AgriSync Procurement Platform',
  },
  {
    value: '75% · Silver',
    label: 'NPTEL IIT Madras Data Science',
  },
  {
    value: 'Chennai, IN',
    label: 'Open to Internships & Collaboration',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'languages',
    categoryLabel: 'Programming Language',
    focus: 'Object-oriented design, core data structures, and problem solving.',
    iconKey: 'coffee',
  },
  {
    id: 'c',
    name: 'C',
    category: 'languages',
    categoryLabel: 'Systems Language',
    focus: 'Procedural logic, memory fundamentals, and algorithmic efficiency.',
    iconKey: 'cpu',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    categoryLabel: 'Programming & Data Science',
    focus: 'Data analysis workflows, scripting, and foundational machine learning prep.',
    iconKey: 'terminal',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'web',
    categoryLabel: 'Web Engineering',
    focus: 'Interactive client-side logic, DOM state management, and browser APIs.',
    iconKey: 'code',
  },
  {
    id: 'html',
    name: 'HTML5',
    category: 'web',
    categoryLabel: 'Semantic Structure',
    focus: 'Accessible document outlines, form validation, and SEO-ready markup.',
    iconKey: 'layout',
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'web',
    categoryLabel: 'Interface Styling',
    focus: 'Responsive grid systems, layout architecture, and adaptive viewports.',
    iconKey: 'palette',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tooling',
    categoryLabel: 'Version Control',
    focus: 'Branching strategies, clean commit history, and change tracking.',
    iconKey: 'git-branch',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tooling',
    categoryLabel: 'Code Hosting & Collaboration',
    focus: 'Repository management, pull request reviews, and static deployment.',
    iconKey: 'folder-git',
  },
];

export const FEATURED_PROJECT: ProjectItem = {
  id: 'agrisync',
  title: 'AgriSync',
  subtitle: 'Smart Agricultural Procurement Platform',
  context: 'Smart India Hackathon (SIH) Project',
  status: 'Active Development',
  summary:
    'A dual-role procurement coordination platform designed to eliminate long waiting lines at agricultural procurement centres through structured time-slot booking and live queue visibility.',
  problemStatement:
    'Agricultural procurement centres frequently experience severe arrival bottlenecks, forcing farmers to wait for hours without predictable scheduling while administrators manage daily crop intakes manually.',
  solutionOverview:
    'AgriSync separates workflows into dedicated Farmer and Procurement Administrator portals. Farmers book verified intake slots in advance, while administrators manage active queues, log crop quantities, and publish transparent procurement status updates.',
  features: [
    'Role-separated Farmer and Procurement Admin authentication flows',
    'Smart queue scheduling and deterministic time-slot allocation',
    'Daily crop procurement tracking and intake volume logging',
    'Real-time procurement stage status visibility for farmers',
  ],
  stack: ['HTML5', 'CSS3', 'JavaScript'],
  workflow: [
    {
      step: '01',
      title: 'Farmer Registration & Portal Entry',
      actor: 'Farmer Role',
      summary: 'Verified onboarding and crop harvest declaration before centre arrival.',
      detail:
        'Farmers sign in to their dedicated workspace, select the crop type and estimated yield, and view available procurement windows at nearby centres.',
    },
    {
      step: '02',
      title: 'Time-Slot Booking & Queue Assignment',
      actor: 'Scheduling Engine',
      summary: 'Automated slot reservation to distribute daily arrival volume.',
      detail:
        'Instead of unscheduled arrivals, each farmer receives a deterministic time window and queue token to minimize idle waiting time.',
    },
    {
      step: '03',
      title: 'Centre Check-In & Admin Dispatch',
      actor: 'Procurement Admin',
      summary: 'Ordered queue progression managed from the administrator console.',
      detail:
        'Procurement staff verify arriving batches against scheduled tokens, advancing the live queue sequentially without manual ledger confusion.',
    },
    {
      step: '04',
      title: 'Procurement Logging & Status Sync',
      actor: 'System Ledger',
      summary: 'Structured daily crop recording and transparent completion status.',
      detail:
        'Completed weights, inspection notes, and settlement statuses are logged per transaction, giving both farmers and admins a clear audit trail.',
    },
  ],
  architectureNotes: [
    'Built with zero-dependency vanilla HTML5, CSS3, and modular JavaScript for lightweight browser execution on low-bandwidth connections.',
    'Clear separation of state views between Farmer booking flows and Administrator intake controls.',
    'Structured around accessible form controls, deterministic status transitions, and responsive layouts for mobile and desktop use.',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-python-ds',
    title: 'Python for Data Science',
    issuer: 'NPTEL — IIT Madras',
    score: '75%',
    recognition: 'Elite + Silver Medal',
    description:
      'Completed IIT Madras coursework covering Python data structures, NumPy/Pandas numerical workflows, exploratory data analysis, and foundational predictive modeling.',
    credentialUrl: 'https://lnkd.in/p/gPYfQPG4',
  },
];
