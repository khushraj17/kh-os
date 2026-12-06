
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Projects.css";

const projects = [
  {
    id: "devtrace",
    name: "DevTrace",
    image:"projects/devtrace.png",
    category: "Backend",
    description: "Developer-focused tooling and backend engineering project.",
    technologies: ["Python", "FastAPI", "PostgreSQL"],
  },
  {
    id: "crop-health",
    name: "Crop Health Detection",
    image:"projects/devtrace.png",
    category: "AI / ML",
    description: "An AI-powered system for detecting crop diseases.",
    technologies: ["Python", "PyTorch", "FastAPI"],
  },
  {
    id: "taskflow",
    name: "TaskFlow",
    image:"projects/devtrace.png",
    category: "Full Stack",
    description: "A task management application with authentication and API integration.",
    technologies: ["React", "FastAPI", "PostgreSQL"],
  },
  {
    id: "deepfake",
    name: "Deepfake Detection",
    image:"projects/devtrace.png",
    category: "AI / ML",
    description: "A web application for detecting manipulated media.",
    technologies: ["React", "TensorFlow", "Python"],
  },
  {
    id: "census",
    name: "India Census Dashboard",
    image:"projects/devtrace.png",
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

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  const goPrevious = () => {
    setActiveIndex(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };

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

        <button
          className="carousel-arrow previous"
          onClick={goPrevious}
          aria-label="Previous project"
        >
          <ChevronLeft />
        </button>

        <div className="carousel-stage">
          {projects.map((project, index) => {
            const offset =
              (index - activeIndex + projects.length) % projects.length;

            const position =
              offset === 0
                ? "active"
                : offset === 1 || offset === projects.length - 1
                  ? offset === 1 ? "next" : "previous"
                  : "hidden";

            return (
              <article
                key={project.id}
                className={`carousel-card ${position}`}
                onClick={() => {
                    if (position === "next") {
                        goNext();
                    } else if (position === "previous") {
                        goPrevious();
                    } else if (position === "active") {
                        setSelectedProject(project.id);
                    }
                    }}
              >
                <div className="carousel-card-visual">
                  <span>KH//OS — PROJECT {String(index + 1).padStart(2, "0")}</span>
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    className="project-preview-image"
                    />
                </div>

                <div className="carousel-card-content">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h2>{project.name}</h2>
                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <button
          className="carousel-arrow next"
          onClick={goNext}
          aria-label="Next project"
        >
          <ChevronRight />
        </button>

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


      <div className="carousel-indicators">
        {projects.map((project, index) => (
          <button
            key={project.id}
            className={index === activeIndex ? "active" : ""}
            onClick={() => setActiveIndex(index)}
            aria-label={`Show ${project.name}`}
          />
        ))}
      </div>

    </div>
  );
}

export default Projects;
