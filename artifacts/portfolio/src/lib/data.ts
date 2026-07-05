export const SOCIAL_LINKS = {
  github: "https://github.com/ifatimazai",
  linkedin: "https://www.linkedin.com/in/ifatimazai",
};

export const PROJECTS = [
  {
    slug: "ai-education-platform",
    title: "AI Education Platform",
    category: "Machine Learning · Full Stack",
    shortDescription: "An intelligent tutoring system that adapts curriculum and difficulty to each student's unique learning patterns using advanced ML models.",
    description: "A comprehensive full-stack learning platform that personalizes education for every student. The system tracks quiz performance, learning velocity, and topic mastery in real time, then uses a custom-trained model to adjust question difficulty and recommend the next best learning path. A live neural network visualizer helps students understand how the underlying model reasons about their answers.",
    image: "/images/project-ai-education.png",
    stack: ["React", "Python", "TensorFlow", "PostgreSQL"],
    features: [
      "Adaptive quizzes that adjust difficulty based on live performance",
      "Real-time neural network visualization for model transparency",
      "Personalized learning paths generated per student",
      "Progress, streak, and mastery analytics dashboard",
    ],
    year: "2024",
    role: "Full Stack AI Engineer",
  },
  {
    slug: "flutter-car-showroom",
    title: "Flutter Car Showroom",
    category: "Mobile App · Premium UI",
    shortDescription: "A premium cross-platform showroom app for browsing, comparing, and booking luxury and performance vehicles.",
    description: "A polished Flutter application built for a premium car dealership, delivering a native, 60fps browsing experience on both iOS and Android. Buyers can filter by brand, compare specs side-by-side, and book test drives directly from the app, all backed by a real-time inventory sync so listings never go stale.",
    image: "/images/project-car-showroom.png",
    stack: ["Flutter", "Dart", "Firebase"],
    features: [
      "Buttery-smooth cross-platform UI built from a single codebase",
      "Real-time inventory sync across dealership locations",
      "Side-by-side spec comparison and favoriting",
      "In-app test drive and booking flow",
    ],
    year: "2024",
    role: "Flutter Developer",
  },
  {
    slug: "ai-code-assistant",
    title: "AI Code Assistant",
    category: "AI Engineering · Developer Tools",
    shortDescription: "An in-editor AI pair programmer that reviews code, explains logic, and suggests improvements in real time.",
    description: "A developer tool that embeds an LLM-powered assistant directly into the coding workflow. It reads the active file, understands surrounding context, and offers inline suggestions, explanations, and refactors through a conversational chat panel, cutting down the time developers spend context-switching to search for answers.",
    image: "/images/project-code-assistant.png",
    stack: ["TypeScript", "OpenAI API", "Node.js"],
    features: [
      "Context-aware code suggestions inside the editor",
      "Conversational chat for explaining and refactoring code",
      "Multi-file project awareness for accurate suggestions",
      "Lightweight extension architecture for fast iteration",
    ],
    year: "2023",
    role: "AI Engineer",
  },
  {
    slug: "analytics-dashboard",
    title: "Analytics Dashboard",
    category: "Full Stack · Data Visualization",
    shortDescription: "A real-time business intelligence dashboard turning raw operational data into actionable insight.",
    description: "A full-stack analytics platform that ingests operational data and renders it as live, interactive charts and geographic breakdowns. Built for teams that need to make fast decisions, the dashboard highlights demand trends, regional performance, and conversion metrics in a single, glanceable view.",
    image: "/images/project-analytics.png",
    stack: ["React", "Node.js", "PostgreSQL", "WebSockets"],
    features: [
      "Live demand and trend charts powered by WebSocket streaming",
      "Interactive world map for regional performance breakdown",
      "Configurable KPI cards and report exports",
      "Role-based dashboards for different teams",
    ],
    year: "2023",
    role: "Full Stack Developer",
  }
];

export const SKILLS = {
  frontend: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion"],
  backend: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs", "WebSockets"],
  ai: ["OpenAI API", "TensorFlow", "Prompt Engineering", "RAG architectures"],
  mobile: ["Flutter", "Dart", "Firebase", "Cross-platform Architecture"],
};
