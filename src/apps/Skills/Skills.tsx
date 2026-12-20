
import { useState } from "react";
import { skills } from "./data/skills";
import type { Skill } from "./data/skills";
import "./Skills.css";

const categories = [
  "All",
  "GenAI",
  "AI / ML",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <main className="skills-container">
      <header className="skills-header">
          {/* <span className="skills-eyebrow">
            A LITTLE ABOUT MY TOOLKIT
          </span> */}

          <h1>
            What I work with
          </h1>

          <p>
            A growing toolkit for building software and intelligent systems.
          </p>

        {/* <span className="skills-count">
          {String(skills.length).padStart(2, "0")} SKILLS
        </span> */}
      </header>

      <nav className="skills-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`skill-filter ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => {
              setActiveCategory(category);
              setSelectedSkill(null);
            }}
          >
            {category}
          </button>
        ))}
      </nav>

      <section className="skills-grid">
        {filteredSkills.map((skill, index) => (
          <button
            key={skill.name}
            type="button"
            className={`skill-card ${
              selectedSkill?.name === skill.name ? "selected" : ""
            }`}
            onClick={() =>
              setSelectedSkill(
                selectedSkill?.name === skill.name ? null : skill
              )
            }
            style={{ animationDelay: `${index * 45}ms` }}
          >
            <span className="skill-card-index">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="skill-card-icon">
              <img src={skill.icon} alt="" />
            </div>

            <div className="skill-card-content">
              <h2>{skill.name}</h2>
              <span>{skill.category}</span>
            </div>

            <span className="skill-card-arrow">↗</span>
          </button>
        ))}
      </section>
          {selectedSkill && (
  <div
    className="skill-modal-backdrop"
    onClick={() => setSelectedSkill(null)}
  >
    <section
      className="skill-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="skill-modal-close"
        onClick={() => setSelectedSkill(null)}
      >
        ×
      </button>

      <div className="skill-modal-header">
        <div className="skill-modal-icon">
          <img src={selectedSkill.icon} alt="" />
        </div>

        <div>
          <span className="skills-eyebrow">
            {selectedSkill.category}
          </span>
          <h2>{selectedSkill.name}</h2>
          <span className="skill-modal-level">
            {selectedSkill.level}
          </span>
        </div>
      </div>

      <p className="skill-modal-description">
        {selectedSkill.description}
      </p>

      <div className="skill-modal-section">
        <h3>TECHNOLOGIES</h3>
        <div className="skill-tags">
          {selectedSkill.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className="skill-modal-section">
        <h3>PROJECTS</h3>
        <div className="skill-tags">
          {selectedSkill.projects.map((project) => (
            <span key={project}>{project}</span>
          ))}
        </div>
      </div>
    </section>
  </div>
)}
    </main>
  );
}

export default Skills;
