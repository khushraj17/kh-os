
export type Skill = {
  name: string;
  category: string;
  level: string;
  description: string;
  technologies: string[];
  projects: string[];
  icon: string;
};

export const skills: Skill[] = [
  // GENERATIVE AI
  {
    name: "LLMs",
    category: "GenAI",
    level: "Learning",
    description: "Exploring large language models, inference and their integration into intelligent applications.",
    technologies: ["Open-weight Models", "Hosted LLM APIs", "Hugging Face"],
    projects: ["NEXAS AI Studio"],
    icon: "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
  },
  {
    name: "LangChain",
    category: "GenAI",
    level: "Learning",
    description: "Exploring components for building applications powered by language models.",
    technologies: ["Chains", "Prompts", "Model Integration", "Retrievers"],
    projects: ["NEXAS AI Studio"],
    icon: "https://imgs.search.brave.com/b-vvp8fK6_Dr7YQV5THhWcMrUg2T5wm1TTZTFRaC3gk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kZXZp/Y29ucy5pby9kZXZp/Y29ucy9pY29ucy9s/YW5nY2hhaW4uc3Zn",
  },
  {
    name: "LangGraph",
    category: "GenAI",
    level: "Learning",
    description: "Exploring stateful agent workflows and graph-based AI orchestration.",
    technologies: ["State Graphs", "Nodes", "Edges", "Agent Workflows"],
    projects: ["NEXAS AI Studio"],
    icon: "https://imgs.search.brave.com/kVL_eAHgwqMyCEpkXnrij5fRsbJf2UPBsrHiWi74dXU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yYXcu/Z2l0aHVidXNlcmNv/bnRlbnQuY29tL2xv/YmVodWIvbG9iZS1p/Y29ucy9yZWZzL2hl/YWRzL21hc3Rlci9w/YWNrYWdlcy9zdGF0/aWMtcG5nL2Rhcmsv/bGFuZ2dyYXBoLnBu/Zw",
  },
  {
    name: "LangSmith",
    category: "GenAI",
    level: "Learning",
    description: "Exploring observability, tracing and evaluation of LLM applications.",
    technologies: ["Tracing", "Debugging", "Evaluation", "Monitoring"],
    projects: ["NEXAS AI Studio"],
    icon: "https://imgs.search.brave.com/UsC42IrhCKMKyd4Mg4r3x8NVfQAxLxycuKxxRgtdCys/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kZXZp/Y29ucy5pby9kZXZp/Y29ucy9pY29ucy9s/YW5nc21pdGguc3Zn",
  },
  {
    name: "RAG",
    category: "GenAI",
    level: "Learning",
    description: "Building retrieval-augmented generation systems that connect language models with external knowledge.",
    technologies: ["Embeddings", "Semantic Search", "Retrieval", "Vector Databases"],
    projects: ["DevTrace"],
    icon: "https://imgs.search.brave.com/TAyFll1Ee8wKHlF-ytBxV2pnj639Szi0m-bswMio-9c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvcHJl/dmlld3MvMDA5LzEx/Ny83NDIvbm9uXzJ4/L3JhZy1sb2dvLXJh/Zy1sZXR0ZXItcmFn/LWxldHRlci1sb2dv/LWRlc2lnbi1pbml0/aWFscy1yYWctbG9n/by1saW5rZWQtd2l0/aC1jaXJjbGUtYW5k/LXVwcGVyY2FzZS1t/b25vZ3JhbS1sb2dv/LXJhZy10eXBvZ3Jh/cGh5LWZvci10ZWNo/bm9sb2d5LWJ1c2lu/ZXNzLWFuZC1yZWFs/LWVzdGF0ZS1icmFu/ZC12ZWN0b3IuanBn",
  },
  {
    name: "AI Agents",
    category: "GenAI",
    level: "Learning",
    description: "Exploring AI workflows involving tools, memory, reasoning and task orchestration.",
    technologies: ["Tool Calling", "Agent Orchestration", "STM", "LTM"],
    projects: ["NEXAS AI Studio"],
    icon: "https://imgs.search.brave.com/p5XMc2Mmxe2ekNBq-15U-cZ2oPtxCO_hvftHtISI9gM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjcv/Mzc2LzY4Mi9zbWFs/bF8yeC9haS1tb2Rl/cm4tZ2VvbWV0cmlj/LWxvZ28tbW9ub2dy/YW0tZGVzaWduLWZv/ci10ZWNoLWNoYXRi/b3QtdmlydHVhbC1h/c3Npc3RhbnQtbmV1/cmFsLW5ldHdvcmst/c2Fhcy1zbWFydC1k/aWdpdGFsLXRvb2wt/Zm9yLXN0YXJ0dXAt/b2YtY29tbXVuaWNh/dGlvbi1zeXN0ZW0t/YW5kLWF1dG9tYXRp/c2F0aW9uLWlsbHVz/dHJhdGlvbi12ZWN0/b3IuanBn",
  },
  {
    name: "AI Engineering",
    category: "GenAI",
    level: "Learning",
    description: "Exploring embeddings, semantic retrieval, LLM applications and agent-based workflows.",
    technologies: ["Sentence Transformers", "Embeddings", "Vector Search", "LLM Memory", "Agentic AI"],
    projects: ["DevTrace", "NEXAS AI Studio"],
    icon: "https://imgs.search.brave.com/0m4D7gO8GqFmPp0hsaw4hQNR0Qmlfr0fV1k5D4Kv4Vs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTYv/NDE0LzYwMS9zbWFs/bC9ibGFjay1taWNy/b2NoaXAtaWNvbi13/aXRoLWdvbGQtZWRn/ZXMtYW5kLWNvZGlu/Zy1zeW1ib2wtZm9y/LXRlY2hub2xvZ3kt/YW5kLXByb2dyYW1t/aW5nLWNvbmNlcHRz/LWZyZWUtcG5nLnBu/Zw",
  },

  // AI / ML
  {
    name: "Python",
    category: "AI / ML",
    level: "Intermediate",
    description: "Building applications, processing data and implementing machine learning workflows.",
    technologies: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    projects: ["DevTrace", "CropSense", "India Census Dashboard"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Data Analysis",
    category: "AI / ML",
    level: "Intermediate",
    description: "Cleaning, exploring and visualising datasets to extract meaningful insights.",
    technologies: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly"],
    projects: ["India Census Dashboard"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
  },
  {
    name: "Machine Learning",
    category: "AI / ML",
    level: "Learning",
    description: "Exploring machine learning workflows, model development and predictive applications.",
    technologies: ["Scikit-learn", "Classification", "Model Evaluation"],
    projects: ["NLP Spam Classification"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  },
  {
    name: "Computer Vision",
    category: "AI / ML",
    level: "Learning",
    description: "Working with image-processing libraries and exploring computer vision applications.",
    technologies: ["OpenCV", "PIL", "Image Processing"],
    projects: ["CropSense", "Deepfake Detection"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  },
  {
    name: "PyTorch",
    category: "AI / ML",
    level: "Learning",
    description: "Exploring deep learning, neural networks and model training.",
    technologies: ["Deep Learning", "Neural Networks"],
    projects: ["CropSense"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  },

  // FRONTEND
  {
    name: "React",
    category: "Frontend",
    level: "Intermediate",
    description: "Building interactive interfaces using reusable components, hooks and state management.",
    technologies: ["React", "TypeScript", "Vite", "CSS"],
    projects: ["KH//OS", "TaskFlow"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "JavaScript",
    category: "Frontend",
    level: "Intermediate",
    description: "Developing interactive web applications using modern JavaScript.",
    technologies: ["ES6+", "DOM", "Async JavaScript", "NPM"],
    projects: ["KH//OS", "TaskFlow"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: "Learning",
    description: "Using static typing and interfaces to build maintainable React applications.",
    technologies: ["Types", "Interfaces", "React", "Vite"],
    projects: ["KH//OS"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "HTML & CSS",
    category: "Frontend",
    level: "Intermediate",
    description: "Creating structured, responsive interfaces with custom styling and layouts.",
    technologies: ["HTML5", "CSS3", "Flexbox", "Grid", "Responsive Design"],
    projects: ["KH//OS", "TaskFlow"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "Streamlit",
    category: "Frontend",
    level: "Intermediate",
    description: "Building interactive Python applications and data dashboards.",
    technologies: ["Python", "Plotly", "Data Visualisation"],
    projects: ["India Census Dashboard"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
  },

  // BACKEND
  {
    name: "FastAPI",
    category: "Backend",
    level: "Intermediate",
    description: "Developing REST APIs, backend services and application integrations with Python.",
    technologies: ["Pydantic", "SQLAlchemy", "REST API", "Uvicorn"],
    projects: ["DevTrace", "TaskFlow"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  },

  // DATABASE
  {
    name: "PostgreSQL",
    category: "Database",
    level: "Intermediate",
    description: "Working with relational databases, SQL queries, schemas and persistent storage.",
    technologies: ["SQL", "Database Design", "SQLAlchemy", "Alembic"],
    projects: ["DevTrace", "TaskFlow"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },

  // TOOLS
  {
    name: "C++",
    category: "Tools",
    level: "Learning",
    description: "Practising data structures, algorithms and problem-solving fundamentals.",
    technologies: ["Arrays", "STL", "Data Structures", "Algorithms"],
    projects: [],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  {
    name: "Docker",
    category: "Tools",
    level: "Learning",
    description: "Using containers and Docker Compose to manage application environments.",
    technologies: ["Docker", "Docker Compose", "Containerization"],
    projects: ["DevTrace"],
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Git & GitHub",
    category: "Tools",
    level: "Intermediate",
    description: "Managing source code, repositories and version history.",
    technologies: ["Git", "GitHub", "Branches", "Git LFS"],
    projects: ["DevTrace", "TaskFlow", "KH//OS"],
    icon: "https://imgs.search.brave.com/RE2xqE3PePll6GXo6dD_IQY1aSpJgdZnevzDSwi6-nM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly96b25h/bG9nby5jb20vYXNz/ZXRzL2dpdGh1Yi1s/b2dvLndlYnA_YXNz/ZXQ9MTMzMg",
  },
];
