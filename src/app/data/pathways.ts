export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  completed: boolean;
  locked: boolean;
  zone?: string; // Added for zone grouping
}

export interface Pathway {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  modules: Module[];
  userGoals: string[];
  progress: number;
  hasZones?: boolean; // Added to indicate if pathway has zones
}

export const pathways: Pathway[] = [
  {
    id: "academics",
    title: "Academics",
    description: "Master academic writing from school to college level",
    icon: "BookOpen",
    color: "from-blue-500 to-cyan-500",
    userGoals: ["student"],
    progress: 0,
    hasZones: true,
    modules: [
      // Zone A - School
      {
        id: "aca-1",
        title: "Letter Writing",
        description: "Learn formal and informal letter writing for school",
        duration: "20 min",
        completed: false,
        locked: false,
        zone: "Zone A - School",
      },
      {
        id: "aca-2",
        title: "Notice Writing",
        description: "Create effective notices for school events and announcements",
        duration: "15 min",
        completed: false,
        locked: true,
        zone: "Zone A - School",
      },
      {
        id: "aca-3",
        title: "Report Writing",
        description: "Write structured reports for school assignments",
        duration: "25 min",
        completed: false,
        locked: true,
        zone: "Zone A - School",
      },
      {
        id: "aca-4",
        title: "Summary & Note Making",
        description: "Master the art of concise summarization and note-taking",
        duration: "18 min",
        completed: false,
        locked: true,
        zone: "Zone A - School",
      },
      // Zone B - College
      {
        id: "aca-5",
        title: "Email Writing",
        description: "Professional email communication for academic purposes",
        duration: "20 min",
        completed: false,
        locked: true,
        zone: "Zone B - College",
      },
      {
        id: "aca-6",
        title: "IV Reports",
        description: "Industrial Visit and Field Trip report writing",
        duration: "30 min",
        completed: false,
        locked: true,
        zone: "Zone B - College",
      },
      {
        id: "aca-7",
        title: "Executive Summaries",
        description: "Write compelling executive summaries for research papers",
        duration: "25 min",
        completed: false,
        locked: true,
        zone: "Zone B - College",
      },
      {
        id: "aca-8",
        title: "Technical Notice",
        description: "Draft technical notices for academic and professional contexts",
        duration: "18 min",
        completed: false,
        locked: true,
        zone: "Zone B - College",
      },
    ],
  },
  {
    id: "school-foundation",
    title: "School Foundation",
    description: "Master academic writing fundamentals - letters, reports, and summaries",
    icon: "GraduationCap",
    color: "from-blue-500 to-cyan-500",
    userGoals: ["student"],
    progress: 0,
    modules: [
      {
        id: "sf-1",
        title: "Formal Letter Writing",
        description: "Learn to write formal letters for school and official purposes",
        duration: "15 min",
        completed: false,
        locked: false,
      },
      {
        id: "sf-2",
        title: "Report Writing Basics",
        description: "Structure and format reports effectively",
        duration: "20 min",
        completed: false,
        locked: true,
      },
      {
        id: "sf-3",
        title: "Summary & Comprehension",
        description: "Master the art of concise summarization",
        duration: "18 min",
        completed: false,
        locked: true,
      },
    ],
  },
  {
    id: "creative-pathway",
    title: "Creative Pathway",
    description: "Unleash your creativity through blogging, storytelling, and poetry",
    icon: "Sparkles",
    color: "from-purple-500 to-pink-500",
    userGoals: ["writer", "student"],
    progress: 0,
    modules: [
      {
        id: "cp-1",
        title: "Storytelling Fundamentals",
        description: "Build compelling narratives that engage readers",
        duration: "25 min",
        completed: false,
        locked: false,
      },
      {
        id: "cp-2",
        title: "Blogging for Beginners",
        description: "Create engaging blog posts that resonate",
        duration: "20 min",
        completed: false,
        locked: true,
      },
      {
        id: "cp-3",
        title: "Poetry & Expression",
        description: "Express emotions through poetic forms",
        duration: "22 min",
        completed: false,
        locked: true,
      },
    ],
  },
  {
    id: "mun-lab",
    title: "MUN Lab",
    description: "Master debate, arguments, and policy writing for Model UN",
    icon: "Users",
    color: "from-green-500 to-emerald-500",
    userGoals: ["student"],
    progress: 0,
    modules: [
      {
        id: "mun-1",
        title: "Debate Structure & Strategy",
        description: "Learn how to construct powerful arguments",
        duration: "30 min",
        completed: false,
        locked: false,
      },
      {
        id: "mun-2",
        title: "Policy Paper Writing",
        description: "Draft effective policy documents",
        duration: "28 min",
        completed: false,
        locked: true,
      },
      {
        id: "mun-3",
        title: "Persuasive Speech",
        description: "Craft speeches that influence and inspire",
        duration: "25 min",
        completed: false,
        locked: true,
      },
    ],
  },
  {
    id: "career-freelance",
    title: "Career & Freelance",
    description: "Stand out with cold emails, resumes, and copywriting skills",
    icon: "Briefcase",
    color: "from-orange-500 to-red-500",
    userGoals: ["job-seeker", "freelancer"],
    progress: 0,
    modules: [
      {
        id: "cf-1",
        title: "Resume That Gets Noticed",
        description: "Create ATS-friendly resumes that land interviews",
        duration: "20 min",
        completed: false,
        locked: false,
      },
      {
        id: "cf-2",
        title: "Cold Email Mastery",
        description: "Write emails that get responses",
        duration: "18 min",
        completed: false,
        locked: true,
      },
      {
        id: "cf-3",
        title: "LinkedIn Profile Optimization",
        description: "Build a professional online presence",
        duration: "22 min",
        completed: false,
        locked: true,
      },
      {
        id: "cf-4",
        title: "Copywriting Basics",
        description: "Write compelling copy that converts",
        duration: "25 min",
        completed: false,
        locked: true,
      },
    ],
  },
  {
    id: "professional-communication",
    title: "Professional Communication",
    description: "Excel in corporate emails, reports, and conflict resolution",
    icon: "Building2",
    color: "from-slate-600 to-slate-800",
    userGoals: ["professional"],
    progress: 0,
    modules: [
      {
        id: "pc-1",
        title: "Corporate Email Etiquette",
        description: "Master professional email communication",
        duration: "15 min",
        completed: false,
        locked: false,
      },
      {
        id: "pc-2",
        title: "Business Report Writing",
        description: "Create clear, actionable business reports",
        duration: "30 min",
        completed: false,
        locked: true,
      },
      {
        id: "pc-3",
        title: "SOPs & Documentation",
        description: "Write standard operating procedures",
        duration: "25 min",
        completed: false,
        locked: true,
      },
      {
        id: "pc-4",
        title: "Conflict Communication",
        description: "Navigate difficult conversations professionally",
        duration: "28 min",
        completed: false,
        locked: true,
      },
    ],
  },
];

export const weeklyChallenge = {
  id: "wc-1",
  title: "Write a Professional Rejection Email",
  description: "You need to decline a job offer politely while keeping the door open for future opportunities.",
  difficulty: "Intermediate",
  points: 150,
  deadline: "2 days left",
  participants: 1247,
};

export const moodPrompts = {
  happy: [
    "Write about a moment that made you smile today",
    "Describe your perfect day in vivid detail",
    "Share a success story from your life",
  ],
  sad: [
    "Express your feelings through a short poem",
    "Write a letter to your future self",
    "Describe what comfort means to you",
  ],
  motivated: [
    "Draft your 5-year vision statement",
    "Write about a goal you're working towards",
    "Create a motivational message for others",
  ],
  creative: [
    "Start a story with 'The door that was never meant to be opened...'",
    "Describe a color without naming it",
    "Write from the perspective of an everyday object",
  ],
  stressed: [
    "List three things you're grateful for today",
    "Write about a place where you feel calm",
    "Describe your ideal stress-free weekend",
  ],
};