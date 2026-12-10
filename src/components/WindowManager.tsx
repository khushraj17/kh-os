import type { Dispatch, SetStateAction, RefObject } from "react";
import Window from "./Window";
import type { AppWindow } from "../types/window";
import { apps } from "../config/apps";

type WindowManagerProps = {
  windows: AppWindow[];
  setWindows: Dispatch<SetStateAction<AppWindow[]>>;
  dockRefs: RefObject<Record<string, HTMLButtonElement | null>>;
  onOpenApp: (id: string) => void;
  onSelectWallpaper: (path: string) => void;
  selectedWallpaper: string | null;
};


function WindowManager({ 
  windows, 
  setWindows, 
  dockRefs, 
  onOpenApp,
  onSelectWallpaper,
  selectedWallpaper,
 }: WindowManagerProps) {


  const focusWindow = (id: string) => {
  setWindows((current) => {
    const highestZ = current.reduce(
      (max, window) => Math.max(max, window.zIndex),
      100
    );

    return current.map((window) =>
      window.id === id
        ? { ...window, zIndex: highestZ + 1 }
        : window
    );
  });
};


const closeWindow = (id: string) => {
  setWindows((current) => current.filter((window) => window.id !== id));
};

const minimizeWindow = (id: string) => {
  setWindows((current) =>
    current.map((window) =>
      window.id === id
        ? { ...window, minimized: true }
        : window
    )
  );
};

const toggleMaximize = (id: string) => {
  setWindows((current) =>
    current.map((window) =>
      window.id === id
        ? { ...window, maximized: !window.maximized }
        : window
    )
  );
};

  return (
  <>
    {windows.map((window) => {
      const app = apps.find((app) => app.id === window.id);

      if (!app) return null;

      return (
        <Window
          key={window.id}
          title={app.title}
          zIndex={window.zIndex}
          initialPosition={window.position}
          onFocus={() => focusWindow(window.id)}
          onClose={() => closeWindow(window.id)}
          onMinimize={() => minimizeWindow(window.id)}
          maximized={window.maximized}
          onToggleMaximize={() => toggleMaximize(window.id)}
          width={window.width}
          height={window.height}
          minimized={window.minimized}
          dockElement={dockRefs.current[window.id] ?? null}
          onResize={(width, height) => {
            setWindows((current) =>
                current.map((item) =>
                item.id === window.id
                    ? { ...item, width, height }
                    : item
                )
            );
            }}
          active={
                !window.minimized &&
                window.zIndex ===
                    Math.max(
                    ...windows
                        .filter((w) => !w.minimized)
                        .map((w) => w.zIndex)
                    )
                }
       >
          {typeof app.content === "function"
            ? app.content({
                onOpenApp,
                onSelectWallpaper,
                selectedWallpaper,
              })
            : app.content}
            
        </Window>
      );
    })}
  </>
);
}

export default WindowManager;