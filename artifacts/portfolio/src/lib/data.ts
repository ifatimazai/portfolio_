export const SOCIAL_LINKS = {
  github: "https://github.com/ifatimazai",
  linkedin: "https://www.linkedin.com/in/ifatimazai",
};

export const PROJECTS = [
  {
    slug: "ai-powered-resume-analyzer",
    title: "AI-Powered Resume Analyzer",
    shortDescription: "AI-driven resume parsing and job-fit scoring platform.",
    description: "A comprehensive full-stack web application designed to bridge the gap between candidates and job requirements. Using the OpenAI API, the system intelligently parses uploaded resumes, extracts key skills and experiences, and provides structured, actionable feedback along with a job-fit score based on specific role descriptions.",
    image: "/images/project-resume-analyzer.png",
    stack: ["React", "Node.js", "OpenAI API", "PostgreSQL"],
    features: [
      "Automated resume parsing and data extraction",
      "Job-fit scoring algorithm comparing resume to job description",
      "Structured candidate feedback generation",
      "Secure user authentication and secure document storage",
    ],
    year: "2024",
    role: "Full Stack AI Engineer",
  },
  {
    slug: "real-time-collaboration-workspace",
    title: "Real-Time Collaboration Workspace",
    shortDescription: "Real-time document collaboration and team chat environment.",
    description: "A high-performance workspace tailored for modern teams. This application integrates live document editing with instantaneous team chat, ensuring that remote teams can collaborate seamlessly without context switching. Built on WebSockets to guarantee low-latency updates and a robust MongoDB backend for persistent storage.",
    image: "/images/project-collaboration.png",
    stack: ["React", "Node.js", "WebSockets", "MongoDB"],
    features: [
      "Live document editing with operational transformation",
      "Real-time team chat and notifications",
      "Role-based access control and workspace management",
      "Version history and document recovery",
    ],
    year: "2023",
    role: "Full Stack Developer",
  },
  {
    slug: "smart-expense-tracker",
    title: "Smart Expense Tracker",
    shortDescription: "Cross-platform mobile application for intelligent spending categorization.",
    description: "A mobile-first solution for personal finance management. The Smart Expense Tracker uses device-native capabilities built with Flutter to deliver a smooth 60fps experience on both iOS and Android. It features smart categorization rules that automatically organize transactions and syncs securely with Firebase for real-time multi-device access.",
    image: "/images/project-expense-tracker.png",
    stack: ["Flutter", "Dart", "Firebase"],
    features: [
      "Cross-platform support (iOS & Android) from a single codebase",
      "Automatic expense categorization engine",
      "Interactive data visualizations and spending reports",
      "Real-time cloud synchronization",
    ],
    year: "2023",
    role: "Flutter Developer",
  },
  {
    slug: "smart-recipe-recommender",
    title: "Smart Recipe Recommender",
    shortDescription: "AI-driven recipe suggestions based on available ingredients.",
    description: "An innovative application that reduces food waste by suggesting recipes based on what users already have in their kitchen. Utilizing a custom TensorFlow model trained on a vast culinary dataset, the app predicts flavor pairings and suggests optimal recipes while respecting user dietary preferences.",
    image: "/images/project-recipe-recommender.png",
    stack: ["Python", "TensorFlow", "Flask", "React"],
    features: [
      "Machine learning-based recipe prediction",
      "Ingredient pantry management system",
      "Dietary restriction filtering (Vegan, Gluten-Free, etc.)",
      "Interactive recipe step-by-step instructions",
    ],
    year: "2022",
    role: "AI & Frontend Engineer",
  }
];

export const SKILLS = {
  frontend: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion"],
  backend: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs", "WebSockets"],
  ai: ["OpenAI API", "TensorFlow", "Prompt Engineering", "RAG architectures"],
  mobile: ["Flutter", "Dart", "Firebase", "Cross-platform Architecture"],
};
