import ProjectModal from "./ProjectModal";
import { useState } from "react";
import "./Projects.css";
import FlexCarousel from "./FlexCarousel";


const projects = [
  {
    id: "devtrace",
    name: "DEVTRACE",
    image: "/projects/devtrace.png",
    category: "AI / Developer Tools",
    description:
      "An AI-powered code intelligence and retrieval system that helps developers understand and search codebases using semantic search, code parsing, embeddings and RAG.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Tree-sitter",
      "Sentence Transformers",
      "Groq"
    ],
    github: "https://github.com/khushraj17/DevTrace",
    liveDemo: "https://devtrace-ebon.vercel.app/",
  },
  {
    id: "crop-health",
    name: "CROPSENSE",
    image: "/projects/CropSense.png",
    category: "AI / ML",
    description:
      "An AI-based crop health detection project designed to identify crop diseases from plant images.",
    technologies: [
      "Python",
      "PyTorch",
      "FastAPI"
    ],
  },
  {
    id: "taskflow",
    name: "TASKFLOW",
    image: "/projects/TaskFlow.png",
    category: "Full Stack Development",
    description:
      "A full-stack task management application with a React frontend, FastAPI backend and PostgreSQL database.",
    technologies: [
      "React",
      "Vite",
      "FastAPI",
      "PostgreSQL"
    ],
    github: "https://github.com/khushraj17/Taskflow",
    liveDemo: "https://taskflow-bay-eight.vercel.app/",
  },
  {
    id: "fundus",
    name: "FUNDUS",
    image: "/projects/fundus.png",
    category: "AI / ML",
    description:
      "Project description needs confirmation.",
    technologies: [],
  },
  {
    id: "census",
    name: "CENSUS",
    image: "/projects/India_census.png",
    category: "Data Visualization",
    description:
      "An interactive India Census dashboard that visualizes demographic data and makes geographical and population insights easier to explore.",
    technologies: [
      "Python",
      "Pandas",
      "Streamlit",
      "Plotly"
    ],
  },
];




function Projects() {

  
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const selectedProjectData = projects.find(
    (project) => project.id === selectedProject
  );

  const carouselItems = projects.map((project) => ({
    src: project.image,
    alt: `${project.name} project preview`,
    title: project.name,
    subtitle: project.category,
  }));

  return (
    <div className="projects-container">
      <header className="projects-header">
        <h1>
          PROJECTS
        </h1>
        <p>Click on a card to view project details.</p>
      </header>

      <div className="projects-carousel"
      // style={{ width: "100%", height: "560px", position: "relative" }}
      // 
      >
    
      <FlexCarousel
        items={carouselItems}
        preset="liquid"
        intro="rise"
        cardHeight={0.67}
        gap={10}
        squeeze={0.2}
        focusOnClick
        captions
        radius={12}
        lensWidth={0.74}
        lensHeight={1.18}
        tilt={62}
        roundness={1}
        bend={0.34}
        reach={0.38}
        curl="twist"
        dispersion={0.45}
        liquid={0}
        followCursor={false}
        autoplay={false}
        interval={4}
        captureWheel
        onChange={(index: number) => setActiveIndex(index)}
        onSelect={(index: number) => {
          console.log("Selected project:", projects[index]?.name);
          setSelectedProject(projects[index]?.id ?? null);
        }}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
        }}
      />
      </div>

          {selectedProjectData && (
            <ProjectModal
              project={selectedProjectData}
              onClose={() => setSelectedProject(null)}
            />
          )}

    </div>
  );
}

export default Projects;
