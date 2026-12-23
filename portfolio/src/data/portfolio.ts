export interface NavItem {
  id: string;
  label: string;
}

export interface CareerInterest {
  id: string;
  label: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  group: 'languages' | 'web' | 'ai-tools';
  skills: string[];
  description: string;
  iconName: 'code' | 'globe' | 'layers' | 'database' | 'brain' | 'wrench';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  summary: string;
  highlights: string[];
  metric?: {
    label: string;
    value: string;
    percent: number;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  extendedOverview: string;
  keyCapabilities: string[];
  techTags: string[];
  imagePath: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  rank: string;
  tier: 'first' | 'second' | 'fifth';
  title: string;
  event: string;
  format: string;
}

export interface ClubItem {
  id: string;
  name: string;
  role: string;
  focus: string;
}

export const HERO_MEDIA = {
  profilePhotoPath: '/assets/aistudio/Me_a0140c82.jpeg',
  profilePhotoAlt: 'Portrait photo of Amaliya Rose',
  certificationPath: '/src/assets/images/cert_ai_datascience_1797921966210.jpg',
  certificationAlt:
    'Abstract geometric glass nodes representing artificial intelligence and data science engineering',
};

export const PROFILE = {
  brand: 'Amaliya Rose',
  name: 'Amaliya Rose',
  role: 'Aspiring Software Developer',
  degreeShort: 'B.E. Computer Science & Engineering',
  location: 'Tamil Nadu, India',
  statusText: 'Available for Internships & Projects',
  tagline:
    'Computer Science & Engineering student focused on building practical software systems, responsive web applications, and exploring AI and machine learning.',
  aboutBio:
    'I am a Computer Science and Engineering student passionate about software development, web technologies and emerging technologies. I enjoy exploring new tools, developing creative solutions and continuously improving my technical skills. I am eager to gain practical experience, work on challenging projects and grow as a software developer.',
  email: 'amaliyarose0@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/amaliyarose0@gmail.com',
  formSubmitAjaxEndpoint: 'https://formsubmit.co/ajax/amaliyarose0@gmail.com',
  socials: {
    linkedin: 'https://linkedin.com/in/amaliyarose',
    github: 'https://github.com/amaliya-rose',
    instagram: 'https://instagram.com/amaliya8673',
  },
};

export const EDUCATION = {
  degree: 'B.E. Computer Science and Engineering',
  institution: "St. Xavier's Catholic College of Engineering, Chunkankadai",
  university: 'Anna University',
  graduationYear: '2028',
  cgpa: '8.1 / 10',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_METRICS = [
  { value: '8.1 / 10', label: 'Current CGPA · Anna University' },
  { value: '2028', label: 'Expected Graduation Year' },
  { value: '75%', label: 'CapeStart Final Assessment' },
  { value: '04', label: 'Competition Honors Won' },
];

export const CAREER_INTERESTS: CareerInterest[] = [
  {
    id: 'software-dev',
    label: 'Software Development',
    summary:
      'Designing structured, maintainable applications using Python, C, and Java with attention to reliability and clean logic.',
  },
  {
    id: 'ai-ml',
    label: 'Artificial Intelligence and Machine Learning',
    summary:
      'Building on internship training at CapeStart to understand applied data science, ML workflows, and modern AI tooling.',
  },
  {
    id: 'web-dev',
    label: 'Web Development',
    summary:
      'Crafting responsive user interfaces and full-stack web workflows with HTML, CSS, JavaScript, Django, and MySQL.',
  },
  {
    id: 'emerging-tech',
    label: 'Emerging Technologies',
    summary:
      'Actively learning new engineering tools and exploring areas from intelligent automation to drone systems on campus.',
  },
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    summary:
      'Sharpening analytical thinking through competitive programming events like CodeSprint’26 and district-level innovation challenges.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    group: 'languages',
    skills: ['Python', 'C', 'Java'],
    description: 'Core programming fundamentals, structured logic, and object-oriented development.',
    iconName: 'code',
  },
  {
    id: 'web-tech',
    title: 'Web Technologies',
    group: 'web',
    skills: ['HTML', 'CSS', 'JavaScript'],
    description: 'Semantic markup, responsive layouts, and interactive client-side behavior.',
    iconName: 'globe',
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    group: 'web',
    skills: ['Django'],
    description: 'Server-side Python web framework for rapid, structured backend development.',
    iconName: 'layers',
  },
  {
    id: 'database',
    title: 'Database',
    group: 'web',
    skills: ['MySQL'],
    description: 'Relational schema design, structured queries, and persistent data management.',
    iconName: 'database',
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    group: 'ai-tools',
    skills: ['Machine Learning', 'AI Tools'],
    description: 'Foundational data science workflows, model concepts, and modern AI productivity tools.',
    iconName: 'brain',
  },
  {
    id: 'tools',
    title: 'Tools',
    group: 'ai-tools',
    skills: ['Git', 'GitHub', 'Eclipse'],
    description: 'Version control, collaborative code hosting, and integrated Java development.',
    iconName: 'wrench',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'capestart',
    company: 'CapeStart Software Pvt. Ltd.',
    role: 'AI and Data Science Engineer Intern',
    duration: '15 June – 14 July 2026',
    summary:
      'Completed an intensive 23-day Skill Development Program focused on artificial intelligence and data science engineering practices.',
    highlights: [
      '23-day structured Skill Development Program in AI and Data Science',
      'Evaluated through a comprehensive final technical assessment',
    ],
    metric: {
      label: 'Final Assessment Score',
      value: '75%',
      percent: 75,
    },
  },
  {
    id: 'ak-infopark',
    company: 'AK Infopark',
    role: 'Full Stack Web Development Intern',
    duration: 'December 2025',
    summary:
      'Gained practical exposure to web development and website creation across core frontend and backend workflows.',
    highlights: [
      'Hands-on practice building structured, responsive web pages',
      'Applied web development fundamentals to end-to-end website creation',
    ],
  },
];

// Add new project entries to this array to expand the responsive project grid automatically.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'vehicle-parking-management-system',
    title: 'Vehicle Parking Management System',
    category: 'Software Engineering',
    year: '2026',
    description:
      'A software-based project focused on managing vehicle parking operations and simplifying parking-related activities.',
    extendedOverview:
      'Designed to streamline daily vehicle parking workflows by centralizing entry records, slot tracking, and exit operations through structured database management and clear software logic.',
    keyCapabilities: [
      'Organized recording of vehicle entry, parking slot allocation, and exit activities',
      'Structured relational database approach to simplify lookup and status tracking',
      'Clear workflow design aimed at reducing manual effort during routine parking operations',
    ],
    techTags: ['Software Engineering', 'Database Management'],
    imagePath: '/src/assets/images/project_smart_parking_1797921966790.jpg',
    imageAlt:
      'Architectural dark-mode visualization of an organized smart vehicle parking facility with geometric lighting',
    repoUrl: 'https://github.com/amaliya-rose',
    featured: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'karka-infini-ai',
    rank: 'First Prize',
    tier: 'first',
    title: 'Karka Infini AI',
    event: 'AI Innovation & Challenge',
    format: 'Team Competition',
  },
  {
    id: 'lanista-web-design',
    rank: 'First Prize',
    tier: 'first',
    title: 'Web Designing Competition',
    event: 'LANISTA 2K26',
    format: 'Individual',
  },
  {
    id: 'yuva-future',
    rank: 'Second Prize',
    tier: 'second',
    title: 'YUVA Future 6.0',
    event: 'District Level Competition',
    format: 'District Level',
  },
  {
    id: 'codesprint-26',
    rank: 'Fifth Prize',
    tier: 'fifth',
    title: "CodeSprint'26",
    event: 'Programming Sprint',
    format: 'Team Competition',
  },
];

export const CERTIFICATION = {
  title: 'CapeStart AI and Data Science Internship Certificate',
  issuer: 'CapeStart Software Pvt. Ltd.',
  period: '15 June – 14 July 2026',
  summary:
    'Awarded upon completing the 23-day Skill Development Program with a 75% final assessment score.',
};

export const CLUBS: ClubItem[] = [
  {
    id: 'drone-club',
    name: 'Drone Club',
    role: 'Member',
    focus: 'Aerial systems, hardware-software collaboration, and emerging tech exploration.',
  },
  {
    id: 'csi-club',
    name: 'CSI Club',
    role: 'Member',
    focus: 'Computer Society of India chapter activities, technical events, and peer learning.',
  },
  {
    id: 'tamil-mantram',
    name: 'Tamil Mantram',
    role: 'Member',
    focus: 'Cultural engagement, language appreciation, and campus community initiatives.',
  },
];
