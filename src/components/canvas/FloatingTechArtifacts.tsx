import React, { useState, useRef, useEffect, useCallback } from 'react';
import { sound } from '../../utils/sound';

export interface TechArtifact {
  id: string;
  name: string;
  category: string;
  icon: string;
  glowColor: string;
  accentHex: string;
  // Base default position (percentages of screen width & height relative to center)
  baseX: number;
  baseY: number;
  depth: number; // 0.3 (far/slow) to 1.2 (close/fast parallax)
  floatSpeed: number;
  floatAmplitude: number;
  phase: number;
}

const DEFAULT_ARTIFACTS: TechArtifact[] = [
  {
    id: 'rag-llm',
    name: 'RAG & Groq LLMs',
    category: 'Generative AI & Vector Search',
    icon: '🧠',
    glowColor: 'rgba(100, 127, 168, 0.5)',
    accentHex: '#7EA1D4',
    baseX: -34,
    baseY: -22,
    depth: 0.85,
    floatSpeed: 1.2,
    floatAmplitude: 14,
    phase: 0.2,
  },
  {
    id: 'xgboost-ml',
    name: 'XGBoost & Scikit',
    category: 'Predictive & Fraud ML',
    icon: '⚡',
    glowColor: 'rgba(245, 158, 11, 0.45)',
    accentHex: '#FBBF24',
    baseX: 32,
    baseY: -20,
    depth: 0.95,
    floatSpeed: 1.4,
    floatAmplitude: 16,
    phase: 1.8,
  },
  {
    id: 'fastapi-python',
    name: 'Python & FastAPI',
    category: 'High-Throughput APIs',
    icon: '🐍',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    accentHex: '#34D399',
    baseX: -36,
    baseY: 16,
    depth: 0.75,
    floatSpeed: 1.1,
    floatAmplitude: 12,
    phase: 3.4,
  },
  {
    id: 'react19',
    name: 'React 19',
    category: 'Modern UI & Dashboards',
    icon: '⚛️',
    glowColor: 'rgba(97, 218, 251, 0.4)',
    accentHex: '#61DAFB',
    baseX: 34,
    baseY: 18,
    depth: 0.8,
    floatSpeed: 1.3,
    floatAmplitude: 15,
    phase: 4.6,
  },
  {
    id: 'faiss-vector',
    name: 'FAISS & ChromaDB',
    category: 'Vector Embeddings & RAG',
    icon: '📊',
    glowColor: 'rgba(168, 85, 247, 0.45)',
    accentHex: '#C084FC',
    baseX: -22,
    baseY: -32,
    depth: 0.65,
    floatSpeed: 0.9,
    floatAmplitude: 10,
    phase: 2.1,
  },
  {
    id: 'shap-xai',
    name: 'SHAP Explainable AI',
    category: 'Interpretability Telemetry',
    icon: '🔍',
    glowColor: 'rgba(244, 63, 94, 0.45)',
    accentHex: '#FB7185',
    baseX: 24,
    baseY: -30,
    depth: 0.7,
    floatSpeed: 1.0,
    floatAmplitude: 11,
    phase: 5.2,
  },
];

interface FloatingTechArtifactsProps {
  mouse: { x: number; y: number };
  scrollProgress: number;
}

export function FloatingTechArtifacts({ mouse, scrollProgress }: FloatingTechArtifactsProps) {
  const [time, setTime] = useState(0);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Store user drag offsets for every badge so users can move all badges freely!
  const [dragOffsets, setDragOffsets] = useState<Record<string, { x: number; y: number }>>({});
  const activeDragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    initialOffsetX: number;
    initialOffsetY: number;
  } | null>(null);

  // 60 FPS animation ticker for organic drifting motion
  useEffect(() => {
    let animId: number;
    const start = performance.now();
    const tick = (now: number) => {
      setTime((now - start) / 1000);
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Global mouse/touch move listener for smooth dragging
  const handlePointerMove = useCallback((e: PointerEvent) => {
    if (!activeDragRef.current) return;
    const { id, startX, startY, initialOffsetX, initialOffsetY } = activeDragRef.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    setDragOffsets((prev) => ({
      ...prev,
      [id]: {
        x: initialOffsetX + dx,
        y: initialOffsetY + dy,
      },
    }));
  }, []);

  const handlePointerUp = useCallback(() => {
    activeDragRef.current = null;
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerup', handlePointerUp);
  }, [handlePointerMove]);

  const startDrag = (id: string, e: React.PointerEvent) => {
    e.stopPropagation();
    sound.playClick();
    const currentOffset = dragOffsets[id] || { x: 0, y: 0 };
    activeDragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      initialOffsetX: currentOffset.x,
      initialOffsetY: currentOffset.y,
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  // Section milestone calculation (moves badges into harmonic formations across sections)
  const p = Math.min(Math.max(scrollProgress, 0), 1);
  const sectionAngle = p * Math.PI * 1.5;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 select-none">
      {DEFAULT_ARTIFACTS.map((artifact, index) => {
        // Natural hovering float oscillation
        const floatY = Math.sin(time * artifact.floatSpeed + artifact.phase) * artifact.floatAmplitude;
        const floatX = Math.cos(time * (artifact.floatSpeed * 0.7) + artifact.phase) * (artifact.floatAmplitude * 0.5);

        // Section orbit drift
        const orbitRadius = 6 * (1 - Math.abs(p - 0.5) * 0.8);
        const orbitX = Math.sin(sectionAngle + index) * orbitRadius;
        const orbitY = Math.cos(sectionAngle + index) * (orbitRadius * 0.6);

        // Responsive mouse parallax based on individual depth
        const parallaxX = mouse.x * (35 * artifact.depth);
        const parallaxY = mouse.y * (24 * artifact.depth);

        // 3D Card Tilt relative to mouse position
        const tiltX = -mouse.y * 14 * artifact.depth;
        const tiltY = mouse.x * 16 * artifact.depth;

        // Custom drag offset if moved by user
        const drag = dragOffsets[artifact.id] || { x: 0, y: 0 };

        const isHovered = hoveredId === artifact.id;

        return (
          <div
            key={artifact.id}
            onPointerDown={(e) => startDrag(artifact.id, e)}
            onMouseEnter={() => {
              setHoveredId(artifact.id);
              sound.playHover();
            }}
            onMouseLeave={() => setHoveredId(null)}
            className="absolute pointer-events-auto cursor-grab active:cursor-grabbing group transition-transform duration-100 ease-out"
            style={{
              left: `calc(50% + ${artifact.baseX}vw + ${drag.x}px)`,
              top: `calc(50% + ${artifact.baseY}vh + ${drag.y}px)`,
              transform: `
                translate(-50%, -50%)
                translate3d(${floatX + orbitX + parallaxX}px, ${floatY + orbitY + parallaxY}px, 0)
                perspective(800px)
                rotateX(${tiltX}deg)
                rotateY(${tiltY}deg)
                scale(${isHovered ? 1.08 : 1.0})
              `,
              zIndex: isHovered ? 30 : Math.round(artifact.depth * 20),
            }}
          >
            {/* Ambient Holographic Glow Aura */}
            <div
              className="absolute -inset-3 rounded-2xl blur-xl opacity-40 group-hover:opacity-85 transition-opacity duration-300 pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${artifact.glowColor} 0%, transparent 70%)`,
              }}
            />

            {/* Glassmorphic Tech Artifact Body */}
            <div
              className="relative px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl glass-panel border border-white/10 group-hover:border-white/30 backdrop-blur-xl shadow-xl transition-all duration-300 flex items-center space-x-2.5 bg-[#0e121c]/80"
              style={{
                boxShadow: isHovered
                  ? `0 14px 35px -5px ${artifact.glowColor}, 0 0 20px -2px ${artifact.glowColor}`
                  : '0 10px 25px -8px rgba(0,0,0,0.7)',
              }}
            >
              {/* Icon Orb */}
              <div
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center text-sm sm:text-base border border-white/10 shadow-inner"
                style={{
                  backgroundColor: `${artifact.accentHex}18`,
                  color: artifact.accentHex,
                }}
              >
                {artifact.icon}
              </div>

              {/* Text Info */}
              <div className="flex flex-col text-left">
                <div className="flex items-center space-x-1.5">
                  <span className="text-xs sm:text-sm font-semibold tracking-wide text-white">
                    {artifact.name}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <span className="text-[10px] text-neutral-400 font-mono tracking-tight hidden sm:inline">
                  {artifact.category}
                </span>
              </div>

              {/* Drag Handle Indicator */}
              <div className="opacity-0 group-hover:opacity-60 transition-opacity pl-1 text-[10px] text-neutral-400 flex flex-col space-y-0.5">
                <span className="block w-2.5 h-[1.5px] bg-neutral-400 rounded-full" />
                <span className="block w-2.5 h-[1.5px] bg-neutral-400 rounded-full" />
              </div>
            </div>

            {/* Draggable Hint Tooltip on First Hover */}
            {isHovered && (
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md bg-black/80 border border-white/10 text-[9px] text-neutral-300 font-mono tracking-wider pointer-events-none animate-fadeIn">
                DRAG TO MOVE
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
