import { useState } from "react";
import Desktop from "./components/Desktop";
import StartupGuide from "./components/StartupGuide/StartupGuide";
import "./App.css";

function App() {

  const [isFullscreen, setIsFullscreen] = useState(false);

  const enterFullscreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } catch (error) {
      console.error("Fullscreen request failed:", error);
    }
  };

  const [skipRecommendation, setSkipRecommendation] = useState(false);

  const [isGuideOpen, setIsGuideOpen] = useState(
    () => localStorage.getItem("khos-onboarding-complete") !== "true"
  );

  const [isSmallScreen] = useState(
    () => window.matchMedia("(max-width: 768px)").matches
  );

  const handleEnter = async () => {
    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      console.error("Fullscreen request failed:", error);
    }

    localStorage.setItem("khos-onboarding-complete", "true");
    setIsGuideOpen(false);
  };

  const openWelcomeGuide = () => {
    setSkipRecommendation(true);
    setIsGuideOpen(true);
  };

  const closeWelcomeGuide = () => {
    setIsGuideOpen(false);
  };

  return (
    <>
      <Desktop onOpenWelcomeGuide={openWelcomeGuide} />

      {isGuideOpen && (
        <StartupGuide
          onEnter={handleEnter}
          onClose={closeWelcomeGuide}
          isSmallScreen={isSmallScreen}
          skipRecommendation={skipRecommendation}
        />
      )}
    </>
  );
}

export default App;
