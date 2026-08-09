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
    id: 'school-management',
    title: 'School Management System',
    icon: '🏫',
    category: 'Full Stack Development',
    year: '2025',
    desc: 'A comprehensive MERN stack school management platform to streamline class organization, attendance tracking, performance assessment, and faculty-student communication.',
    image: '/school-management.png',
    screenshots: ['/school-management.png', '/school-management.png', '/school-management.png'],
    link: '#',
    github: 'https://github.com/YadavAshutosh1/MERN-School-Management-System',
    problem: 'Schools struggle with manual record-keeping, scattered attendance data, and inefficient communication between teachers, students, and administrators.',
    solution: 'Built a full-stack MERN application with role-based dashboards for Admin, Teachers, and Students — centralizing all school operations in one platform.',
    impact: 'Enables schools to digitize their entire workflow — from student enrollment to performance tracking — reducing administrative overhead and improving transparency.',
    features: [
      'Role-based access: Admin, Teacher & Student dashboards',
      'Student & faculty management with records',
      'Attendance tracking and reporting',
      'Performance assessment and marks management',
      'Feedback and communication system',
      'Responsive design for all devices'
    ],
    techStack: [
      { name: 'React.js', role: 'Frontend Library', icon: '⚛' },
      { name: 'Node.js', role: 'Runtime Environment', icon: '🟢' },
      { name: 'Express.js', role: 'Web Framework', icon: '⚡' },
      { name: 'MongoDB', role: 'Database', icon: '🍃' },
      { name: 'Redux', role: 'State Management', icon: '🔄' },
      { name: 'Tailwind CSS', role: 'Styling Framework', icon: '🎨' }
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Express']
  },
];
