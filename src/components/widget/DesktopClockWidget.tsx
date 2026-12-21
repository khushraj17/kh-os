
import { useEffect, useRef, useState } from "react";

type DesktopClockWidgetProps = {
  position: { x: number; y: number };
  onPositionChange: (x: number, y: number) => void;
  desktopBounds: {
    width: number;
    height: number;
  };
};

function DesktopClockWidget({
  position,
  onPositionChange,
  desktopBounds,
}: DesktopClockWidgetProps) {
  const [now, setNow] = useState(new Date());

  const isDragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.button !== 0) return;

    const rect = event.currentTarget.getBoundingClientRect();

    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    isDragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging.current) return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = Math.max(
      0,
      Math.min(
        event.clientX - dragOffset.current.x,
        desktopBounds.width - rect.width
      )
    );

    const y = Math.max(
      0,
      Math.min(
        event.clientY - dragOffset.current.y,
        desktopBounds.height - rect.height
      )
    );

    onPositionChange(x, y);
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    isDragging.current = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const time = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const date = now.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="desktop-widget clock-widget"
      style={{
        left: position.x,
        top: position.y,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <span className="clock-widget-label">LOCAL TIME</span>

      <h2>{time}</h2>

      <span className="clock-widget-date">{date}</span>
    </div>
  );
}

export default DesktopClockWidget;
