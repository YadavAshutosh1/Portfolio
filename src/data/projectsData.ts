export interface TechItem {
  name: string;
  role: string;
  icon: string; // emoji or short name
}

export interface Project {
  id: string;
  title: string;
  icon: string;
  category: string;
  year: string;
  desc: string;
  image: string;
  screenshots: string[];
  link: string;
  github?: string;
  problem: string;
  solution: string;
  impact: string;
  features: string[];
  techStack: TechItem[];
  tags: string[];
}

export const projectsData: Project[] = [
  {
    id: 'task-manager',
    title: 'Task Manager App',
    icon: '✅',
    category: 'Full Stack Development',
    year: '2024',
    desc: 'A complete productivity solution with real-time updates and team collaboration features built on the MERN stack.',
    image: '/task-manager.png',
    screenshots: ['/task-manager.png', '/task-manager.png', '/task-manager.png'],
    link: 'https://frontend-task-nine-pied.vercel.app/login',
    github: 'https://github.com/yadavashutosh1',
    problem: 'Traditional task lists often lack real-time synchronization, causing teams to work on outdated data and duplicate efforts.',
    solution: 'Built a MERN stack application with Socket.io for live sync, ensuring every team member always sees the current project state.',
    impact: 'Enables teams to manage complex workflows efficiently, reducing missed deadlines and improving cross-team collaboration in real-time.',
    features: [
      'Real-time task updates with Socket.IO',
      'User authentication and authorization',
      'Drag & drop task management',
      'Team collaboration & commenting',
      'Email notifications for task updates',
      'Responsive design for all devices'
    ],
    techStack: [
      { name: 'React.js', role: 'Frontend Library', icon: '⚛' },
      { name: 'Node.js', role: 'Runtime Environment', icon: '🟢' },
      { name: 'Express.js', role: 'Web Framework', icon: '⚡' },
      { name: 'MongoDB', role: 'Database', icon: '🍃' },
      { name: 'Socket.IO', role: 'Real-time Engine', icon: '🔌' },
      { name: 'Tailwind CSS', role: 'Styling Framework', icon: '🎨' }
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Socket.io']
  },
  {
    id: 'winzee-chat',
    title: 'Winzee Web Chat',
    icon: '💬',
    category: 'Product Design',
    year: '2023',
    desc: 'Real-time messaging platform with seamless sync across all devices, built for speed and simplicity.',
    image: '/project2.png',
    screenshots: ['/project2.png', '/project2.png', '/project2.png'],
    link: '#',
    github: 'https://github.com/yadavashutosh1',
    problem: "Most corporate chat tools are either too heavy or don't offer enough customization for specific team needs.",
    solution: "Built a modular chat interface focused on performance and minimalism, with toggleable features like file sharing and voice notes.",
    impact: 'Enables teams, communities, and friends to communicate instantly, improving collaboration and connectivity in real-time.',
    features: [
      'Real-time messaging with instant delivery',
      'User authentication and online status',
      'Group conversations and channels',
      'File and media sharing',
      'Message notifications',
      'Responsive design for mobile & desktop'
    ],
    techStack: [
      { name: 'Next.js', role: 'Frontend Framework', icon: '▲' },
      { name: 'Firebase', role: 'Backend & Auth', icon: '🔥' },
      { name: 'Tailwind CSS', role: 'Styling Framework', icon: '🎨' },
      { name: 'Framer Motion', role: 'Animations', icon: '🎭' },
      { name: 'TypeScript', role: 'Type Safety', icon: '🔷' },
      { name: 'Socket.IO', role: 'Real-time Engine', icon: '🔌' }
    ],
    tags: ['Next.js', 'Firebase', 'Tailwind CSS', 'Framer Motion']
  },
  {
    id: 'ai-interface',
    title: 'AI Chat Interface',
    icon: '🤖',
    category: 'Frontend Engineering',
    year: '2024',
    desc: 'Modern AI interaction dashboard built with performance in mind, providing a clean and intuitive user experience.',
    image: '/project1.png',
    screenshots: ['/project1.png', '/project1.png', '/project1.png'],
    link: '#',
    github: 'https://github.com/yadavashutosh1',
    problem: 'Early AI interfaces often felt clunky and lacked proper context management for long, complex conversations.',
    solution: 'Developed a stream-optimized frontend that handles high-frequency text updates smoothly with persistent local context storage.',
    impact: 'Dramatically improved the user experience of AI interactions, making them feel natural and responsive rather than mechanical.',
    features: [
      'Streaming AI responses in real-time',
      'Persistent conversation history',
      'Context window management',
      'Code syntax highlighting',
      'Dark & light mode support',
      'Mobile responsive layout'
    ],
    techStack: [
      { name: 'React.js', role: 'Frontend Library', icon: '⚛' },
      { name: 'TypeScript', role: 'Type Safety', icon: '🔷' },
      { name: 'OpenAI API', role: 'AI Integration', icon: '🧠' },
      { name: 'GSAP', role: 'Animations', icon: '✨' },
      { name: 'Node.js', role: 'Backend Runtime', icon: '🟢' },
      { name: 'Tailwind CSS', role: 'Styling Framework', icon: '🎨' }
    ],
    tags: ['React', 'TypeScript', 'OpenAI API', 'GSAP']
  }
];
