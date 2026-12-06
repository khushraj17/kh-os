
import { useState } from "react";
import "./About.css";

import {
  FolderKanban,
  Code2,
  FileText,
  Mail,
  UserRound,
  Route,
  Lightbulb,
  Headphones,
  X,
} from "lucide-react";

type AboutProps = {
  onOpenApp: (id: string) => void;
};

const floatingApps = [
  { id: "projects", label: "Projects", Icon: FolderKanban },
  { id: "skills", label: "Skills", Icon: Code2 },
  { id: "resume", label: "Resume", Icon: FileText },
  { id: "contact", label: "Contact", Icon: Mail },
];

const personalTopics = [
  { id: "who", label: "Who Am I?", Icon: UserRound },
  { id: "journey", label: "My Journey", Icon: Route },
  { id: "drives", label: "What Drives Me", Icon: Lightbulb },
  { id: "beyond", label: "Beyond Code", Icon: Headphones },
];

const topicContent: Record<string, { title: string; description: string }> = {
  who: {
    title: "Who Am I?",
    description:
      "I'm Khushraj Rane, a B.Tech student specializing in Artificial Intelligence and Machine Learning. I enjoy exploring ideas and turning them into working applications.",
  },
  journey: {
    title: "My Journey",
    description:
      "My journey is about learning by building. From Python and data analysis to backend engineering, machine learning and GenAI, I keep exploring new areas through practical projects.",
  },
  drives: {
    title: "What Drives Me",
    description:
      "Curiosity drives me. I enjoy understanding how things work, solving problems, experimenting with ideas and continuously improving through hands-on learning.",
  },
  beyond: {
    title: "Beyond Code",
    description:
      "Outside programming, I enjoy music, movies, anime and cricket. I also value learning new things and exploring different perspectives.",
  },
};

function About({ onOpenApp }: AboutProps) {
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  const activeContent = activeTopic
    ? topicContent[activeTopic]
    : null;

  return (
    <div className="about-canvas">
      <img
        src="/images/me_img2.png"
        alt="Khushraj Rane"
        className="about-hero-image"
      />

      <div className="about-identity">
        <h1>KHUSHRAJ RANE</h1>
        <p>AN ENGINEER</p>
      </div>

      <div className="floating-apps">
        {floatingApps.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`floating-app ${id}`}
            onClick={() => onOpenApp(id)}
            title={`Open ${label}`}
          >
            <Icon size={26} strokeWidth={1.7} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="identity-buttons">
        {personalTopics.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`identity-button ${id}`}
            onClick={() => setActiveTopic(id)}
          >
            <Icon size={19} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {activeContent && (
        <>
        <div
            className="identity-popup-backdrop"
            onClick={() => setActiveTopic(null)}
          />
        <div className="identity-popup">
          <div className="identity-popup-header">
            <span>{activeContent.title}</span>

            <button
              onClick={() => setActiveTopic(null)}
              aria-label="Close information window"
            >
              <X size={17} />
            </button>
          </div>

          <div className="identity-popup-content">
            <p>{activeContent.description}</p>
          </div>
        </div>
        </>
      )}
    </div>
  );
}

export default About;
