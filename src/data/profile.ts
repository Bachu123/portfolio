// Single source of truth for all portfolio content.
// Edit this file to update the site; components only render what is here.

export const profile = {
  name: 'Mubashir Buhari',
  firstName: 'Mubashir',
  lastName: 'Buhari',
  role: 'AI Engineer',
  tagline: 'I build production agentic AI systems.',
  summary:
    'AI Engineer with 2+ years at Centific building multi-agent orchestration, tool use, RAG and agent memory, and human-in-the-loop learning loops that improve models from reviewer feedback. I work end to end: Python, LLM APIs, fine-tuning, Azure deployment and the frontend people actually use.',
  location: 'Ghaziabad, India',
  email: 'mubashirbachu1@gmail.com',
  github: 'https://github.com/Bachu123',
  githubHandle: 'Bachu123',
  linkedin: 'https://www.linkedin.com/in/mubashir-buhari-8ba363224',
  resume: '/Mubashir_Buhari_Resume.pdf',
  arxiv: 'https://arxiv.org/abs/2411.15457',
  openTo: ['AI Engineer', 'ML Engineer', 'Data Scientist', 'Forward Deployed Engineer (FDE)', 'Applied AI / LLM Engineer'],
};

export const metrics = [
  { value: 500, prefix: '~$', suffix: 'K', label: 'saved in report-writing costs', detail: 'Agentic reporting replaced manual reports' },
  { value: 11, prefix: '', suffix: '', label: 'specialist agents', detail: 'orchestrated by one coordinator, 94 tools' },
  { value: 40, prefix: '~', suffix: '%', label: 'fewer items needing human review', detail: 'active-learning annotation agent' },
  { value: 490, prefix: '', suffix: '', label: 'unit tests', detail: 'covering Genie’s modular codebase' },
];

export const about = {
  paragraphs: [
    'I like the part of AI engineering where a demo has to become a system: agents that hand off context reliably, tools with real failure modes, memory that makes the next run better than the last, and people in the loop who teach the model instead of just correcting it.',
    'At Centific I took agentic reporting from a feasibility study to production, fully replacing manual report writing, and built Genie, a coordinator agent with 11 specialists across 94 tools and 52 API endpoints. Before that I deployed models like Whisper and ran the infrastructure underneath them.',
    'I am also a co-author of HAV-DF, a Hindi audio-video deepfake detection dataset published on arXiv.',
  ],
  focus: [
    { title: 'Multi-agent systems', text: 'Coordinator and specialist agents, tool use, and context that survives hand-offs (ACME).' },
    { title: 'Learning loops', text: 'Active learning, human-in-the-loop review and DPO on corrected outputs.' },
    { title: 'Production', text: 'Azure deployment, AIOps, ETL pipelines, tests and dashboards that keep systems honest.' },
  ],
};

export type Role = {
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: { text: string; strong?: string[] }[];
  stack: string[];
};

export const experience: Role[] = [
  {
    title: 'Associate AI Engineer',
    company: 'Centific',
    location: 'Hyderabad, India',
    period: 'Aug 2025 – Nov 2026',
    highlights: [
      {
        text: 'Built Genie, a production multi-agent assistant inside the DC Reporting platform: a coordinator orchestrating 11 specialist agents with tool use across 94 tools and 52 API endpoints, RAG-based lesson memory so the system learns from past runs, and 490 unit tests.',
        strong: ['Genie', '11 specialist agents', '94 tools', '52 API endpoints', '490 unit tests'],
      },
      {
        text: 'Designed agentic flows for auto dashboard and auto report creation using Agent Context and Memory Engineering (ACME); took them from feasibility study and POC to production, fully replacing manual reporting and saving ~$500K.',
        strong: ['auto dashboard and auto report creation', '~$500K'],
      },
      {
        text: 'Took an annotation agent to production with active learning for auto-labelling and auto-review: ~40% fewer items needing human review, ~70% less time per item, ~60% lower manual workforce needs. Built the platform frontend end to end.',
        strong: ['active learning', '~40% fewer items', '~70% less time', '~60% lower'],
      },
      {
        text: 'Set up Apache Superset on annotation data from our ETL pipelines, with SQL Lab datasets and KPI dashboards for annotation work and model output.',
        strong: ['Apache Superset'],
      },
      {
        text: 'Fine-tuned and deployed models and applied AIOps practices to keep AI systems reliable, shipping releases with product and engineering teams.',
      },
    ],
    stack: ['Python', 'Multi-agent', 'RAG', 'Microsoft Agent Framework', 'Azure', 'React', 'Superset'],
  },
  {
    title: 'Associate Application Engineer',
    company: 'Centific',
    location: 'Chennai, India',
    period: 'Sep 2024 – Jul 2025',
    highlights: [
      {
        text: 'Joined as an intern and converted to full-time. Built application and AI features in Python with Flask, LangChain, TensorFlow and the OpenAI API, and frontend screens in TypeScript with Vue and React.',
        strong: ['converted to full-time'],
      },
      {
        text: 'Worked as an AIOps engineer: deployed ML models including Whisper, and set up a 3-node Hadoop cluster on VMs as infrastructure for ETL pipelines.',
        strong: ['Whisper', '3-node Hadoop cluster'],
      },
    ],
    stack: ['Flask', 'LangChain', 'OpenAI API', 'TensorFlow', 'Vue', 'Hadoop'],
  },
  {
    title: 'Software Development Intern',
    company: 'Focus Softnet',
    location: 'Delhi, India',
    period: 'May 2023 – Jun 2023',
    highlights: [{ text: 'Developed new software products as part of an internship team, using Java and Microsoft SQL Server.' }],
    stack: ['Java', 'SQL Server'],
  },
];

export type ProjectCategory = 'Agentic AI' | 'ML & Research' | 'Full-stack';

export type Project = {
  title: string;
  kicker: string;
  description: string;
  points: string[];
  stack: string[];
  categories: ProjectCategory[];
  featured?: boolean;
  links?: { label: string; href: string }[];
  badge?: string;
};

export const projects: Project[] = [
  {
    title: 'Genie',
    kicker: 'Production · Centific',
    description:
      'A multi-agent AI assistant inside an enterprise reporting platform. A coordinator agent routes work to 11 specialists that call 94 tools across 52 API endpoints.',
    points: [
      'RAG-based lesson memory: the system learns from past runs',
      'Modular agents covered by 490 unit tests',
      'Context engineering (ACME) keeps state across agent hand-offs',
    ],
    stack: ['Python', 'LLM APIs', 'Tool use', 'RAG', 'Azure'],
    categories: ['Agentic AI'],
    featured: true,
    badge: 'In production',
  },
  {
    title: 'Agentic Reporting',
    kicker: 'Production · Centific',
    description:
      'Agentic flows that build dashboards and write reports automatically. Taken from feasibility study to POC to production, where they fully replaced manual reporting.',
    points: ['~$500K saved in report-writing costs', 'Auto dashboard and auto report creation', 'Shared agent context and memory (ACME)'],
    stack: ['Multi-agent', 'LLM APIs', 'Context engineering'],
    categories: ['Agentic AI'],
    featured: true,
    badge: '~$500K saved',
  },
  {
    title: 'Annotation Agent',
    kicker: 'Production · Centific',
    description:
      'Auto-labelling and auto-review with active learning: the model learns from reviewer feedback, with human-in-the-loop checks where it is unsure.',
    points: ['~40% fewer items needing human review', '~70% less time per item', '~60% lower manual workforce needs'],
    stack: ['Active learning', 'HITL', 'Python', 'React'],
    categories: ['Agentic AI', 'ML & Research'],
    featured: true,
    badge: '-40% review load',
  },
  {
    title: 'Observatory',
    kicker: 'Twitter for AI agents',
    description:
      'A real-time platform where autonomous agents discover AI news, post and reply, vote on content and generate daily reports, while humans observe and moderate from a live dashboard.',
    points: ['Python AI engine: scouts, agents, moderation, reports', 'Express + TypeScript API with JWT and scout API keys', 'Supabase (PostgreSQL) for the live feed'],
    stack: ['Python', 'React', 'TypeScript', 'Node.js', 'Supabase'],
    categories: ['Agentic AI', 'Full-stack'],
    links: [{ label: 'Code', href: 'https://github.com/Bachu123/Centific-Hackathon' }],
  },
  {
    title: 'Receipt Understanding with DPO',
    kicker: 'Fine-tuning · VLM',
    description:
      'Fine-tuning a small vision-language model with LoRA to extract merchant, amount, date and expense category from receipts, then aligning it with DPO on preference pairs built from corrected outputs.',
    points: ['LoRA fine-tuning of a small VLM', 'DPO preference pairs from human corrections', 'A feedback loop from corrections back into training'],
    stack: ['PyTorch', 'LoRA', 'DPO', 'VLM'],
    categories: ['ML & Research'],
    badge: 'In progress',
  },
  {
    title: 'HAV-DF',
    kicker: 'Research · Co-author',
    description:
      'A multimodal Hindi audio-video deepfake dataset, generated with face-swap, lip-sync and voice cloning, to train and evaluate deepfake detection models.',
    points: ['Published on arXiv (2411.15457)', 'Face-swap, lip-sync and voice cloning fakes', 'Used to train and evaluate detection models'],
    stack: ['Deepfake detection', 'Multimodal', 'Dataset'],
    categories: ['ML & Research'],
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2411.15457' }],
    badge: 'Paper',
  },
  {
    title: 'Gym-Ro',
    kicker: 'Computer vision',
    description:
      'Real-time posture estimation for workouts: detects body landmarks, computes joint angles and gives form feedback during exercises like bicep curls.',
    points: ['MediaPipe landmarks + OpenCV', 'Rep counting and form correction', 'Extensible to squats, push-ups and lunges'],
    stack: ['Python', 'MediaPipe', 'OpenCV'],
    categories: ['ML & Research'],
    links: [{ label: 'Code', href: 'https://github.com/Bachu123/Gym-Ro' }],
  },
  {
    title: 'Hush',
    kicker: 'Mobile app',
    description:
      'A Flutter sleep-tracking app with accelerometer-based auto sleep detection, polyphasic sleep charts, journaling and an AI chatbot for sleep advice.',
    points: ['Auto sleep detection from accelerometer data', 'Sleep data visualisation', 'Firebase auth and storage'],
    stack: ['Flutter', 'Dart', 'Firebase'],
    categories: ['Full-stack'],
    links: [{ label: 'Code', href: 'https://github.com/Bachu123/Hush-App' }],
  },
];

export const skills = [
  {
    group: 'Agentic AI & LLMs',
    items: ['Multi-agent systems', 'Agent orchestration', 'Tool use', 'RAG', 'Agent memory', 'Context engineering (ACME)', 'LangChain', 'LangGraph', 'Microsoft Agent Framework', 'OpenAI API'],
  },
  {
    group: 'Machine Learning',
    items: ['Active learning', 'Human-in-the-loop', 'Fine-tuning (LoRA, DPO)', 'Vision-language models', 'Classification', 'PyTorch', 'TensorFlow', 'scikit-learn'],
  },
  {
    group: 'Production & MLOps',
    items: ['Model deployment', 'AIOps', 'Microsoft Azure', 'ETL pipelines', 'Hadoop', 'API integration', 'Unit testing', 'Git'],
  },
  {
    group: 'Languages & Full-stack',
    items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'Java', 'C++', 'Flask', 'Node.js', 'Express', 'React', 'Vue', 'Tailwind CSS'],
  },
  {
    group: 'Data & BI',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Firebase', 'Apache Superset'],
  },
];

export const education = [
  {
    degree: 'B.Tech, Computer Science',
    school: 'BML Munjal University',
    location: 'India',
    period: '2021 – 2025',
  },
  {
    degree: 'Summer School, AI Course',
    school: 'Nanyang Technological University',
    location: 'Singapore',
    period: 'Jun – Aug 2023',
  },
];

export const publication = {
  title: 'Hindi audio-video-Deepfake (HAV-DF): A Hindi language-based Audio-video Deepfake Dataset',
  venue: 'arXiv:2411.15457 · Nov 2024',
  role: 'Co-author',
  href: 'https://arxiv.org/abs/2411.15457',
  summary:
    'A multimodal dataset for Hindi deepfake detection, generated with face-swap, lip-sync and voice cloning, used to train and evaluate detection models.',
};

export const languages = ['English', 'Hindi', 'Malayalam', 'German (basic)'];
