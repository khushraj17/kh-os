
import { useState } from "react";
import { skills } from "./data/skills";
import type { Skill } from "./data/skills";
import "./Skills.css";

const categories = [
  "All",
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
        <div>
          <span className="skills-eyebrow">KH//OS — CAPABILITIES</span>
          <h1>Technical Arsenal</h1>
          <p>Technologies I use to build and solve problems.</p>
        </div>

        <span className="skills-count">
          {skills.length.toString().padStart(2, "0")} SKILLS
        </span>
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
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <span className="skill-card-index">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="skill-card-content">
              <h2>{skill.name}</h2>
              <span>{skill.category}</span>
            </div>

            <span className="skill-card-arrow">↗</span>
          </button>
        ))}
      </section>

      {selectedSkill && (
        <aside className="skill-detail">
          <button
            type="button"
            className="skill-detail-close"
            onClick={() => setSelectedSkill(null)}
          >
            CLOSE ×
          </button>

          <span className="skills-eyebrow">
            {selectedSkill.category}
          </span>

          <h2>{selectedSkill.name}</h2>
          <p>{selectedSkill.description}</p>

          <h3>TECHNOLOGIES</h3>
          <div className="skill-tags">
            {selectedSkill.technologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <h3>PROJECTS</h3>
          <div className="skill-tags">
            {selectedSkill.projects.map((project) => (
              <span key={project}>{project}</span>
            ))}
          </div>

          <div className="skill-level">
            <span>PROFICIENCY</span>
            <strong>{selectedSkill.level}</strong>
          </div>
        </aside>
      )}
    </main>
  );
}

export default Skills;
