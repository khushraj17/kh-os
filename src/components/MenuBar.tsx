
import "./Menubar.css";

import { useEffect, useState, type RefObject } from "react";
import {
  // Wifi,
  // BatteryFull,
  // Volume2,
  ChevronDown,
  Maximize2,
  Minimize2,
} from "lucide-react";

import Dock from "./Dock";

type MenuBarProps = {
  onOpenApp: (id: string) => void;
  dockRefs: RefObject<Record<string, HTMLButtonElement | null>>;
  onOpenWelcomeGuide: () => void;
};

function MenuBar({
  onOpenApp,
  dockRefs,
  onOpenWelcomeGuide,
}: MenuBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [helpOpen, setHelpOpen] = useState(false);

  const [isFullscreen, setIsFullscreen] = useState(
    Boolean(document.fullscreenElement)
  );

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener(
        "fullscreenchange",
        handleFullscreenChange
      );
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen toggle failed:", error);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const time = currentTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const date = currentTime.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
  });

  return (
    <header className="menu-bar">
      <div className="menu-left">
        <span className="os-logo">KHUSHRAJ</span>

        <div className="help-menu-container">
          <button
            className={`menu-item ${helpOpen ? "active-app" : ""}`}
            onClick={() => setHelpOpen((prev) => !prev)}
          >
            Help <ChevronDown size={12} />
          </button>

          {helpOpen && (
            <div className="help-dropdown">
              <button
                onClick={() => {
                  onOpenWelcomeGuide();
                  setHelpOpen(false);
                }}
              >
                Welcome Guide
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="menu-center">
        <Dock onOpenApp={onOpenApp} dockRefs={dockRefs} />
      </div>

      <div className="menu-right">
        <button
          className="fullscreen-button"
          onClick={toggleFullscreen}
          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? (
            <Minimize2 size={14} />
          ) : (
            <Maximize2 size={14} />
          )}
        </button>

        {/* <Wifi size={14} />
        <Volume2 size={14} />
        <BatteryFull size={16} /> */}
        
        <span className="menu-date">{date}</span>
        <span className="menu-time">{time}</span>
      </div>
    </header>
  );
}

export default MenuBar;
