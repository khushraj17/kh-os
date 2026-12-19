
import { X, ExternalLink } from "lucide-react";
import "./ProjectModal.css";
import { useState } from "react";


export type Project = {
  id: string;
  name: string;
  image: string;
  category: string;
  description: string;
  technologies: string[];
  github?: string;
  liveDemo?: string;
};

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
};

function ProjectModal({ project, onClose }: ProjectModalProps) {

  const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
      if (isClosing) return;

      setIsClosing(true);
      setTimeout(onClose, 250);
    };


  return (
    <div
        className="project-modal-backdrop"
        onClick={handleClose}
        role="presentation"
      >
        <section
          className={`project-modal ${isClosing ? "closing" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => event.stopPropagation()}
        >
        <header className="project-modal-header">
          <div className="project-modal-brand">
            <span>KH//OS</span>
            <span>SELECTED PROJECT / {project.id.toUpperCase()}</span>
          </div>

          <button
            className="project-modal-close"
            onClick={handleClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </header>

        <main className="project-modal-body">
          <div className="project-modal-preview">
            <img src={project.image} alt={`${project.name} preview`} />
          </div>

          <div className="project-modal-info">
            <span className="project-modal-category">
              {project.category}
            </span>

            <h2 id="project-modal-title">{project.name}</h2>

            <p>{project.description}</p>

            <div className="project-modal-tech">
              <span className="project-modal-label">TECH STACK</span>

              <div className="project-modal-tech-list">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </div>
        </main>

        <footer className="project-modal-footer">
          <span>KHUSHRAJ RANE / PORTFOLIO</span>

          <div className="project-modal-actions">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                {/* <Github size={15} /> */}
                GitHub
              </a>
            )}

            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} />
                Live Demo
              </a>
            )}
          </div>
        </footer>
      </section>
    </div>
  );
}

export default ProjectModal;
