
import { useState } from "react";
import "./Projects.css";
import FlexCarousel from "./FlexCarousel";

const projects = [
  {
    id: "devtrace",
    name: "DevTrace",
    image: "/projects/devtrace.png",
    category: "Backend",
    description: "Developer-focused tooling and backend engineering project.",
    technologies: ["Python", "FastAPI", "PostgreSQL"],
  },
  {
    id: "crop-health",
    name: "Crop Health Detection",
    image: "/projects/devtrace.png",
    category: "AI / ML",
    description: "An AI-powered system for detecting crop diseases.",
    technologies: ["Python", "PyTorch", "FastAPI"],
  },
  {
    id: "taskflow",
    name: "TaskFlow",
    image: "/projects/devtrace.png",
    category: "Full Stack",
    description: "A task management application with authentication and API integration.",
    technologies: ["React", "FastAPI", "PostgreSQL"],
  },
  {
    id: "deepfake",
    name: "Deepfake Detection",
    image: "/projects/devtrace.png",
    category: "AI / ML",
    description: "A web application for detecting manipulated media.",
    technologies: ["React", "TensorFlow", "Python"],
  },
  {
    id: "census",
    name: "India Census Dashboard",
    image: "/projects/devtrace.png",
    category: "Data Visualization",
    description: "An interactive dashboard for exploring Indian census data.",
    technologies: ["Python", "Pandas", "Streamlit", "Plotly"],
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
        <div>
          <span className="projects-eyebrow">PORTFOLIO / WORK</span>
          <h1>SELECTED PROJECTS</h1>
          <p>Exploring ideas. Building real-world solutions.</p>
        </div>

        <div className="projects-count">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <small>/ {String(projects.length).padStart(2, "0")}</small>
        </div>
      </header>

      <div className="projects-carousel">
    
      <FlexCarousel
        items={carouselItems}
        preset="liquid"
        intro="rise"
        cardHeight={0.8}
        gap={16}
        squeeze={0.2}
        focusOnClick
        captions
        fit="natural"
        radius={0}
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
          setSelectedProject(projects[index]?.id ?? null);
        }}
        style={{
          width: "100%",
          height: "520px",
          position: "relative",
        }}
      />
      </div>

      {selectedProjectData && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="project-modal-header">
              <span>PROJECT DETAILS / KH//OS</span>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ×
              </button>
            </div>

            <div className="project-modal-image">
              <img
                src={selectedProjectData.image}
                alt={`${selectedProjectData.name} preview`}
              />
            </div>

            <div className="project-modal-content">
              <span className="project-category">
                {selectedProjectData.category}
              </span>

              <h2>{selectedProjectData.name}</h2>
              <p>{selectedProjectData.description}</p>

              <div className="project-technologies">
                {selectedProjectData.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            <div className="project-modal-footer">
              <span>KHUSHRAJ RANE / SELECTED WORK</span>
              <span>PROJECT DETAILS</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Projects;
