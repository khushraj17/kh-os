import type { ReactNode } from "react";
import About from "../apps/About/About";
import Projects from "../apps/Projects/Projects";
import WallpaperGallery from "../apps/Wallpaper/WallpaperGallery";


export type AppDefinition = {
  id: string;
  title: string;

  content:
  | ReactNode
  | ((props: {
      onOpenApp: (id: string) => void;
      onSelectWallpaper: (path: string) => void;
      selectedWallpaper: string | null;
    }) => ReactNode);

  };

export const apps: AppDefinition[] = [
  {
    id: "about",
    title: "About Me",
    content: ({ onOpenApp }) => <About onOpenApp={onOpenApp} />,
  },
  {
    id: "projects",
    title: "Projects",
    content: <Projects />,
  },

  {
    id: "wallpaper",
    title: "Wallpaper Gallery",
    content: ({ onSelectWallpaper, selectedWallpaper }) => (
      <WallpaperGallery
        onSelectWallpaper={onSelectWallpaper}
        selectedWallpaper={selectedWallpaper}
      />
    ),
  },
  
  {
    id: "skills",
    title: "Skills",
    content: (
      <>
        <h1>Skills</h1>
        <p>My technical skills and tools.</p>
      </>
    ),
  },
  {
    id: "resume",
    title: "Resume",
    content: (
      <>
        <h1>Resume</h1>
        <p>My education, experience and career profile.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <>
        <h1>Contact</h1>
        <p>Let's connect.</p>
      </>
    ),
  },
  {
    id: "terminal",
    title: "Terminal",
    content: (
      <>
        <h1>Terminal</h1>
        <p>KH//OS Terminal</p>
      </>
    ),
  },
];