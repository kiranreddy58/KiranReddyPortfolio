import React, { useRef, useState, useCallback, useEffect } from 'react';

export interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
  scale?: number;
  isMovable?: boolean;
  floatDelay?: number;
  floatIntensity?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export function InteractiveCard({
  children,
  className = '',
  glowColor = 'rgba(200, 109, 81, 0.1)',
  maxTilt = 4.0,
  scale = 1.015,
  isMovable = true,
  floatDelay = 0,
  floatIntensity = 4,
  onClick,
  style = {},
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });

  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, initialX: 0, initialY: 0 });

  const [ambientFloatY, setAmbientFloatY] = useState(0);

  useEffect(() => {
    let animId: number;
    const start = performance.now();
    const tick = (now: number) => {
      if (!isHovered && !isDragging) {
        const elapsed = (now - start) / 1000;
        const y = Math.sin(elapsed * 1.5 + floatDelay) * floatIntensity;
        setAmbientFloatY(y);
      } else {
        setAmbientFloatY(0);
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isHovered, isDragging, floatDelay, floatIntensity]);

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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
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
          translate3d(${dragOffset.x}px, ${dragOffset.y + (isHovered ? -5 : ambientFloatY)}px, 0px)
          perspective(1000px)
          rotateX(${tilt.x}deg)
          rotateY(${tilt.y}deg)
          scale3d(${isHovered ? scale : 1}, ${isHovered ? scale : 1}, 1)
        `,
        transition: isDragging
          ? 'none'
          : isHovered
          ? 'transform 140ms ease-out, border-color 250ms ease, box-shadow 300ms ease'
          : 'transform 450ms cubic-bezier(0.2, 0.9, 0.3, 1), border-color 400ms ease, box-shadow 400ms ease',
        ...style,
      }}
      className={`relative overflow-hidden rounded-2xl border select-none transition-all ${
        isDragging
          ? 'cursor-grabbing border-[#C86D51] shadow-[0_24px_50px_rgba(200,109,81,0.18)] z-30'
          : isMovable
          ? 'cursor-grab'
          : 'cursor-default'
      } ${
        isHovered
          ? 'border-[#C86D51]/60 shadow-[0_16px_36px_-6px_rgba(200,109,81,0.12)] bg-[#FAF7F2]/92 backdrop-blur-lg'
          : 'border-[#EAE5DC]/90 bg-[#FAF7F2]/85 shadow-[0_4px_20px_-2px_rgba(40,30,20,0.04)] backdrop-blur-md'
      } ${className}`}
    >
      {/* Specular Warm Terracotta Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(450px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${glowColor}, transparent 70%)`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default InteractiveCard;
