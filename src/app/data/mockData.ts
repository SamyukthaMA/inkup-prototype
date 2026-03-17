export interface LeaderboardUser {
  rank: number;
  name: string;
  points: number;
  badge: string;
  avatar: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  title: string;
  excerpt: string;
  content: string;
  pathway: string;
  toasts: number;
  roasts: number;
  comments: number;
  timestamp: string;
}

export interface Comment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  type: "toast" | "roast";
  timestamp: string;
}

export const leaderboardData: LeaderboardUser[] = [
  { rank: 1, name: "Sarah Chen", points: 12450, badge: "Master Communicator", avatar: "SC" },
  { rank: 2, name: "Alex Kumar", points: 11890, badge: "Wordsmith Elite", avatar: "AK" },
  { rank: 3, name: "Jordan Mills", points: 10340, badge: "Writing Guru", avatar: "JM" },
  { rank: 4, name: "Priya Sharma", points: 9820, badge: "Creative Mind", avatar: "PS" },
  { rank: 5, name: "Marcus Johnson", points: 9150, badge: "Pro Writer", avatar: "MJ" },
  { rank: 6, name: "Emma Watson", points: 8760, badge: "Story Teller", avatar: "EW" },
  { rank: 7, name: "David Lee", points: 8340, badge: "Corporate Pro", avatar: "DL" },
  { rank: 8, name: "Sophie Turner", points: 7920, badge: "Email Master", avatar: "ST" },
  { rank: 9, name: "Ryan Chen", points: 7450, badge: "MUN Expert", avatar: "RC" },
  { rank: 10, name: "Maya Patel", points: 7100, badge: "Rising Star", avatar: "MP" },
];

export const communityPosts: CommunityPost[] = [
  {
    id: "post-1",
    author: "Emma Watson",
    avatar: "EW",
    title: "My First Cold Email That Got a Response!",
    excerpt: "After completing the Career & Freelance pathway, I finally wrote a cold email that got me a freelance project...",
    content: "Dear [Client Name],\n\nI noticed your recent post about needing content writers for your tech blog. As someone passionate about making complex topics accessible, I'd love to contribute.\n\nI've written 50+ articles on cloud computing and cybersecurity, published on [Platform]. My pieces average 5k+ views and consistently rank in Google's top 10 results.\n\nWould you be open to a quick 15-minute call this week?\n\nBest regards,\nEmma",
    pathway: "Career & Freelance",
    toasts: 142,
    roasts: 8,
    comments: 34,
    timestamp: "2 hours ago",
  },
  {
    id: "post-2",
    author: "Ryan Chen",
    avatar: "RC",
    title: "Policy Paper for MUN - Climate Action",
    excerpt: "Working on my first position paper for an upcoming MUN conference. Would love feedback on my opening statement...",
    content: "Committee: United Nations Environment Programme\nTopic: Accelerating Climate Action in Developing Nations\nCountry: India\n\nIndia recognizes the urgent need for climate action while balancing developmental aspirations of 1.4 billion citizens. As the world's third-largest emitter yet among the lowest per capita, India proposes a framework emphasizing climate justice...",
    pathway: "MUN Lab",
    toasts: 89,
    roasts: 12,
    comments: 21,
    timestamp: "5 hours ago",
  },
  {
    id: "post-3",
    author: "Priya Sharma",
    avatar: "PS",
    title: "Short Story: The Last Letter",
    excerpt: "Experimented with emotional storytelling after the Creative Pathway modules. This is a 500-word piece about...",
    content: "The envelope was yellowed, its edges soft from years of being held. Maria had carried it in her pocket for three decades, never once opening it.\n\n'Read me when you're ready,' her grandmother had said, pressing it into her palm the day before she passed. Maria had nodded, tears streaming, thinking she'd be ready in days. Weeks. Months at most.\n\nThirty years later, she finally understood: you're never ready to say goodbye...",
    pathway: "Creative Pathway",
    toasts: 203,
    roasts: 3,
    comments: 47,
    timestamp: "1 day ago",
  },
  {
    id: "post-4",
    author: "David Lee",
    avatar: "DL",
    title: "Conflict Resolution Email - Handled a Tough Situation",
    excerpt: "Used the techniques from Professional Communication to address a client complaint. Here's how I approached it...",
    content: "Dear Mr. Peterson,\n\nThank you for bringing this matter to my attention. I understand your frustration with the delayed delivery, and I want to address your concerns directly.\n\nHere's what happened and our action plan:\n\n1. Root Cause: [Explanation without excuses]\n2. Immediate Fix: [Concrete steps taken]\n3. Prevention: [Long-term solutions]\n\nI take full responsibility and am committed to ensuring this doesn't happen again...",
    pathway: "Professional Communication",
    toasts: 167,
    roasts: 15,
    comments: 28,
    timestamp: "2 days ago",
  },
];

export const userStats = {
  name: "You",
  points: 3450,
  currentRank: 127,
  level: 8,
  streak: 12,
  skillScores: {
    clarity: 72,
    tone: 65,
    grammar: 88,
    structure: 70,
    creativity: 58,
    persuasion: 63,
  },
  recentActivity: [
    { module: "Corporate Email Etiquette", date: "Today", score: 85 },
    { module: "Resume That Gets Noticed", date: "Yesterday", score: 78 },
    { module: "Storytelling Fundamentals", date: "2 days ago", score: 92 },
  ],
};
