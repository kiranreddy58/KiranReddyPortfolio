import { useEffect, useState } from 'react';

interface CyberOrbitalRingsProps {
  mouse: { x: number; y: number };
  scrollProgress: number;
}

export function CyberOrbitalRings({ mouse, scrollProgress }: CyberOrbitalRingsProps) {
  const [time, setTime] = useState(0);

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

  const p = Math.min(Math.max(scrollProgress, 0), 1);
  const pulse = Math.sin(time * 1.5) * 0.08 + 1.0;

  return (
    <div
      className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      style={{ perspective: '1100px' }}
    >
      <div
        className="relative flex items-center justify-center transition-transform duration-500 ease-out"
        style={{
          transform: `
            translateY(${mouse.y * 12}px)
            translateX(${mouse.x * -16}px)
            rotateX(${68 + mouse.y * -8}deg)
            rotateY(${mouse.x * 12}deg)
            scale(${pulse * (1.0 - p * 0.15)})
          `,
          width: 'clamp(360px, 48vw, 680px)',
          height: 'clamp(360px, 48vw, 680px)',
        }}
      >
        {/* Ring 1: Primary Outer Cyber Ring (Clockwise Rotation) */}
        <div
          className="absolute inset-0 rounded-full border border-accent-blue/30"
          style={{
            transform: `rotateZ(${time * 8}deg)`,
            borderStyle: 'dashed',
            borderWidth: '1.5px',
            boxShadow: '0 0 25px rgba(100, 127, 168, 0.2), inset 0 0 25px rgba(100, 127, 168, 0.15)',
          }}
        >
          {/* Glowing telemetry nodes along the perimeter */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] animate-pulse" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-blue/80 shadow-[0_0_8px_#647FA8]" />
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 rounded-full bg-accent-blue/80 shadow-[0_0_8px_#647FA8]" />
        </div>

        {/* Ring 2: Inner Precision Telemetry Ring (Counter-Clockwise Rotation) */}
        <div
          className="absolute inset-8 rounded-full border border-purple-500/20"
          style={{
            transform: `rotateZ(${-time * 12}deg)`,
            borderWidth: '1px',
            boxShadow: '0 0 20px rgba(168, 85, 247, 0.15)',
          }}
        >
          {/* Subtle tick markers */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-purple-400/60" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-3 bg-purple-400/60" />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-3 h-1 bg-purple-400/60" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-3 h-1 bg-purple-400/60" />
        </div>

        {/* Ring 3: Tight Core Energy Halo */}
        <div
          className="absolute inset-16 rounded-full border border-cyan-400/15"
          style={{
            transform: `rotateZ(${time * 16}deg)`,
            borderStyle: 'dotted',
            borderWidth: '1.5px',
          }}
        />

        {/* Center Volumetric Glow Disc */}
        <div
          className="absolute inset-20 rounded-full blur-2xl opacity-25 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(100, 127, 168, 0.45) 0%, rgba(139, 92, 246, 0.15) 50%, transparent 75%)',
          }}
        />
      </div>
    </div>
  );
}
