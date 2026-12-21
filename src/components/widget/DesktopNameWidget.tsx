
import { useRef } from "react";

type DesktopNameWidgetProps = {
  position: { x: number; y: number };
  onPositionChange: (x: number, y: number) => void;
  desktopBounds: {
    width: number;
    height: number;
  };
};

function DesktopNameWidget({
  position,
  onPositionChange,
  desktopBounds,
}: DesktopNameWidgetProps) {
  const isDragging = useRef(false);

  const dragOffset = useRef({ x: 0, y: 0 });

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

  return (
    <div
      className="desktop-widget name-widget"
      style={{
        left: position.x,
        top: position.y,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <span className="name-widget-label">
        WELCOME TO MY SPACE
      </span>

      <h1>KHUSHRAJ RANE</h1>

      <span className="name-widget-subtitle">
        DECODING THE UNKNOWN
      </span>
    </div>
  );
}

export default DesktopNameWidget;
