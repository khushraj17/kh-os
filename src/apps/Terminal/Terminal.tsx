
import { useEffect, useRef, useState } from "react";
import "./Terminal.css";

type TerminalLine = {
  type: "input" | "output" | "error" | "system";
  content: string;
};

function Terminal() {
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  const [input, setInput] = useState("");
  const [cursorPosition, setCursorPosition] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "system", content: "KH//OS Terminal v1.0.0" },
    { type: "system", content: 'Type "help" to see available commands.' },
    { type: "system", content: "" },
  ]);

  // Scroll to latest output
  useEffect(() => {
    terminalBodyRef.current?.scrollTo({
      top: terminalBodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [lines]);

  // Update cursor position when input changes
  const updateCursorPosition = () => {
    const inputElement = inputRef.current;

    if (inputElement) {
      setCursorPosition(inputElement.selectionStart ?? input.length);
    }
  };

  const commands: Record<string, string> = {
    help: `Available commands:

help       Show available commands
about      About Khushraj
skills     View technical skills
projects   View featured projects
contact    Contact information
github     Open GitHub profile
linkedin   Open LinkedIn profile
portfolio  Open portfolio website
date       Show current date
whoami     Display current user
clear      Clear terminal`,

    about: `
Name: Khushraj Rane
Role: AI/ML Engineer
Education: B.Tech CSE (AIML)
College: OIST, Bhopal
Focus: AI, ML, Backend Engineering`,

    skills: `
Programming: Python, C++, SQL
AI/ML: NumPy, Pandas, Scikit-learn, NLP, RAG
Backend: FastAPI, REST APIs
Database: PostgreSQL, pgvector
Tools: Git, GitHub, Docker`,

    projects: `
Featured Projects:

01. DevTrace - AI Codebase Intelligence
02. TaskFlow - Task Management Application
03. CropSense - Crop Disease Detection
04. India Census - Data Visualization

Visit the Projects app for details.`,

    contact: `
Email: khushrajrane@gmail.com
GitHub: github.com/khushraj17
LinkedIn: linkedin.com/in/khushraj-rane-772abb30b/`,

    whoami: "khushraj@khos",
  };

  const executeCommand = (command: string) => {
    const trimmed = command.trim();
    if (!trimmed) return;

    const [cmd] = trimmed.toLowerCase().split(/\s+/);

    const newLines: TerminalLine[] = [
      { type: "input", content: trimmed },
    ];

    if (cmd === "clear") {
      setLines([]);
      setInput("");
      setCursorPosition(0);
      return;
    }

    if (cmd === "github") {
      window.open("https://github.com/khushraj17", "_blank");
      newLines.push({
        type: "system",
        content: "Opening GitHub profile...",
      });
    } else if (cmd === "linkedin") {
      window.open(
        "https://www.linkedin.com/in/khushraj-rane-772abb30b/",
        "_blank"
      );
      newLines.push({
        type: "system",
        content: "Opening LinkedIn profile...",
      });
    } else if (cmd === "portfolio") {
      window.open("https://kh-os-neon.vercel.app/", "_blank");
      newLines.push({
        type: "system",
        content: "Opening portfolio...",
      });
    } else if (cmd === "date") {
      newLines.push({
        type: "output",
        content: new Date().toLocaleString(),
      });
    } else if (commands[cmd]) {
      newLines.push({
        type: "output",
        content: commands[cmd],
      });
    } else {
      newLines.push({
        type: "error",
        content: `Command not found: ${cmd}. Type "help" for available commands.`,
      });
    }

    setLines((prev) => [...prev, ...newLines]);
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInput("");
    setCursorPosition(0);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      executeCommand(input);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (history.length === 0) return;

      const nextIndex =
        historyIndex === -1
          ? history.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      requestAnimationFrame(updateCursorPosition);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) return;

      const nextIndex = historyIndex + 1;

      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }

      requestAnimationFrame(updateCursorPosition);
    }
  };

  return (
    <main className="terminal-container">
      <div
        className="terminal-body"
        ref={terminalBodyRef}
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line, index) => (
          <div key={index} className={`terminal-line ${line.type}`}>
            {line.type === "input" && (
              <span className="terminal-prompt">
                khushraj@khos:~$
              </span>
            )}

            <pre>{line.content}</pre>
          </div>
        ))}

        <div className="terminal-input-line">
          <span className="terminal-prompt">
            khushraj@khos:~$
          </span>

          <div className="terminal-input-wrapper">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                requestAnimationFrame(updateCursorPosition);
              }}
              onClick={updateCursorPosition}
              onKeyUp={updateCursorPosition}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck={false}
              aria-label="Terminal command"
              autoFocus
            />

            <span
              className="terminal-block-cursor"
              style={{ left: `${cursorPosition}ch` }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default Terminal;
