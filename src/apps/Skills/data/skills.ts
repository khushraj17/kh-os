
export type Skill = {
  name: string;
  category: string;
  level: string;
  description: string;
  technologies: string[];
  projects: string[];
};

export const skills: Skill[] = [
  {
    name: "Python",
    category: "AI / ML",
    level: "Advanced",
    description: "Building applications, processing data and implementing machine learning workflows.",
    technologies: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    projects: ["DevTrace", "CropSense"],
  },
  {
    name: "React",
    category: "Frontend",
    level: "Intermediate",
    description: "Building responsive interfaces using reusable components and state management.",
    technologies: ["React", "TypeScript", "Vite", "CSS"],
    projects: ["KH//OS", "TaskFlow"],
  },
  {
    name: "FastAPI",
    category: "Backend",
    level: "Intermediate",
    description: "Developing REST APIs and backend services with Python.",
    technologies: ["Python", "Pydantic", "REST API"],
    projects: ["DevTrace", "TaskFlow"],
  },
  {
    name: "PyTorch",
    category: "AI / ML",
    level: "Learning",
    description: "Exploring deep learning, neural networks and model training.",
    technologies: ["Deep Learning", "Neural Networks"],
    projects: ["CropSense"],
  },
  {
    name: "PostgreSQL",
    category: "Database",
    level: "Intermediate",
    description: "Working with relational databases, SQL and persistent application storage.",
    technologies: ["SQL", "Database Design", "SQLAlchemy"],
    projects: ["DevTrace", "TaskFlow"],
  },
  {
    name: "Docker",
    category: "Tools",
    level: "Learning",
    description: "Using containers to create consistent development and deployment environments.",
    technologies: ["Docker", "Docker Compose"],
    projects: ["DevTrace", "TaskFlow"],
  },
];
