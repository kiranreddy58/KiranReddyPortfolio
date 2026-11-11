import React, { useRef, useState, useCallback } from 'react';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
  scale?: number;
  isMovable?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function InteractiveCard({
  children,
  className = '',
  glowColor = 'rgba(148, 163, 184, 0.18)',
  maxTilt = 4.0,
  scale = 1.015,
  isMovable = true,
  onClick,
  style = {},
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  // Draggable physics state
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, initialX: 0, initialY: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isDragging) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setSpotlightPos({ x, y });

    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    setTilt({
      x: -normY * maxTilt,
      y: normX * maxTilt,
    });
  }, [maxTilt, isDragging]);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (isDragging) return;
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Pointer drag listeners for 100% movable cards
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // If clicking an interactive button or link, don't hijack drag
    const target = e.target as HTMLElement;
    if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
      return;
    }
    if (!isMovable) return;

    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      initialX: dragOffset.x,
      initialY: dragOffset.y,
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  const handlePointerMove = useCallback((e: PointerEvent) => {
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setDragOffset({
      x: dragStartRef.current.initialX + dx,
      y: dragStartRef.current.initialY + dy,
    });
  }, []);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  }, [handlePointerMove]);

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      style={{
        transform: `
          translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0px)
          perspective(1000px)
          rotateX(${tilt.x}deg)
          rotateY(${tilt.y}deg)
          scale3d(${isHovered ? scale : 1}, ${isHovered ? scale : 1}, 1)
        `,
        transition: isDragging
          ? 'none'
          : isHovered
          ? 'transform 120ms ease-out, border-color 250ms ease, box-shadow 250ms ease'
          : 'transform 500ms cubic-bezier(0.2, 0.9, 0.3, 1), border-color 400ms ease, box-shadow 400ms ease',
        ...style,
      }}
      className={`relative overflow-hidden rounded-2xl glass-panel border select-none transition-all ${
        isDragging
          ? 'cursor-grabbing border-slate-400/80 shadow-[0_20px_50px_rgba(0,0,0,0.7)] z-30'
          : isMovable
          ? 'cursor-grab'
          : 'cursor-default'
      } ${
        isHovered
          ? 'border-white/25 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.6)] bg-[#0d1017]/92'
          : 'border-white/10 bg-[#090b10]/80 shadow-lg'
      } ${className}`}
    >
      {/* Specular Radial Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${glowColor}, transparent 75%)`,
        }}
      />

      {/* Subtle Metallic Edge Highlight Gradient */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-400"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(148,163,184,0.08) 100%)',
        }}
      />

      {/* Card Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
