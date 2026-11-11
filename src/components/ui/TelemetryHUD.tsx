import { useState, useRef, useCallback } from 'react';
import { sound } from '../../utils/sound';
import { Volume2, VolumeX, Move } from 'lucide-react';

interface TelemetryHUDProps {
  mouse: { x: number; y: number };
  scrollProgress: number;
  activeSection: string;
}

export function TelemetryHUD({ mouse, scrollProgress, activeSection }: TelemetryHUDProps) {
  const [audioEnabled, setAudioEnabled] = useState(sound.enabled);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, initialX: 0, initialY: 0 });

  const toggleSound = () => {
    const newState = sound.toggle();
    setAudioEnabled(newState);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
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
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setDragOffset({
      x: dragStartRef.current.initialX + dx,
      y: dragStartRef.current.initialY + dy,
    });
  }, []);

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false;
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  }, [handlePointerMove]);

  return (
    <>
      {/* 1. Top-Left System Status HUD (Draggable/Movable) */}
      <div
        onPointerDown={handlePointerDown}
        style={{
          transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)`,
        }}
        className="fixed top-20 left-6 z-30 hidden lg:flex items-center space-x-3 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-[10px] font-mono text-neutral-300 shadow-xl backdrop-blur-md cursor-grab active:cursor-grabbing hover:border-accent-blue/40 transition-colors select-none"
      >
        <span className="flex items-center space-x-1.5 text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold tracking-wider uppercase">ONLINE</span>
        </span>
        <span className="text-white/20">|</span>
        <span className="text-neutral-400 uppercase tracking-widest text-[9px]">
          SYS: 60FPS
        </span>
        <span className="text-white/20">|</span>
        <span className="text-neutral-300 font-semibold tracking-wide">
          SEC: {activeSection.toUpperCase()}
        </span>
        <Move className="w-2.5 h-2.5 text-neutral-500 opacity-50 hover:opacity-100" />
      </div>

      {/* 2. Top-Right Audio & Spatial Ambience Button */}
      <button
        onClick={toggleSound}
        onMouseEnter={() => sound.playHover()}
        className="fixed top-5 right-6 z-40 flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 hover:border-accent-blue/40 text-[11px] font-mono text-neutral-300 hover:text-white transition-all shadow-lg backdrop-blur-md cursor-pointer"
        title="Toggle Procedural Micro-Sounds"
      >
        {audioEnabled ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-accent-blue-bright animate-pulse" />
            <span className="tracking-wide text-[10px]">AUDIO ON</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
            <span className="tracking-wide text-[10px] text-neutral-400">SOUND FX</span>
          </>
        )}
      </button>

      {/* 3. Bottom-Right Dynamic Telemetry Coordinates */}
      <div className="fixed bottom-5 right-6 z-20 pointer-events-none hidden md:flex items-center space-x-3 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-[10px] font-mono text-neutral-400 shadow-lg backdrop-blur-md select-none">
        <span className="flex items-center space-x-1">
          <span className="text-neutral-500">X:</span>
          <span className="text-neutral-200">{(mouse.x).toFixed(2)}</span>
        </span>
        <span className="flex items-center space-x-1">
          <span className="text-neutral-500">Y:</span>
          <span className="text-neutral-200">{(mouse.y).toFixed(2)}</span>
        </span>
        <span className="text-white/20">|</span>
        <span className="flex items-center space-x-1 text-accent-blue-bright">
          <span className="text-neutral-500">PROG:</span>
          <span>{Math.round(scrollProgress * 100)}%</span>
        </span>
      </div>
    </>
  );
}
