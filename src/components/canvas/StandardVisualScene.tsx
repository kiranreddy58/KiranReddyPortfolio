import { useEffect, useRef, useState } from 'react';

interface StandardVisualSceneProps {
  scrollProgress: number; // 0 to 1
  mouse: { x: number; y: number };
}

export function StandardVisualScene({
  scrollProgress,
  mouse,
}: StandardVisualSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [time, setTime] = useState(0);

  // Time ticker for smooth 60 FPS breathing and floating physics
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

  // Universal 2D Canvas Stardust Particles with Interactive Mouse Physics
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle constellation seed
    const particleCount = 55;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.0 + 0.8,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.3 - 0.08,
      alpha: Math.random() * 0.35 + 0.1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mousePixelX = (mouse.x + 1) * 0.5 * width;
      const mousePixelY = (-mouse.y + 1) * 0.5 * height;

      particles.forEach((p) => {
        // Natural drift
        p.x += p.vx + mouse.x * 0.15;
        p.y += p.vy;
        p.pulse += 0.015;

        // Interactive mouse repulsion
        const dx = p.x - mousePixelX;
        const dy = p.y - mousePixelY;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 1) {
          const force = (120 - dist) / 120;
          p.x += (dx / dist) * force * 2.5;
          p.y += (dy / dist) * force * 2.5;
        }

        // Screen wrap
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const currentAlpha = p.alpha * (0.7 + Math.sin(p.pulse) * 0.3);
        ctx.fillStyle = `rgba(148, 163, 184, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [mouse.x, mouse.y]);

  // Section milestone calculation
  const p = Math.min(Math.max(scrollProgress, 0), 1);

  // Avatar framing offset across sections
  let avatarTargetXPercent = 0;
  let avatarTargetScale = 1.0;

  if (p < 0.18) {
    // 1. HOME: Center-right presentation
    avatarTargetXPercent = 14;
    avatarTargetScale = 1.0;
  } else if (p < 0.40) {
    // 2. ABOUT: Shifts left to leave room for bio
    const t = (p - 0.18) / (0.40 - 0.18);
    avatarTargetXPercent = 14 - 32 * t;
    avatarTargetScale = 0.98;
  } else if (p < 0.65) {
    // 3. SKILLS: Shifts right to showcase skills cards
    const t = (p - 0.40) / (0.65 - 0.40);
    avatarTargetXPercent = -18 + 36 * t;
    avatarTargetScale = 0.98;
  } else if (p < 0.85) {
    // 4. PROJECTS: Shifts left for project cards
    const t = (p - 0.65) / (0.85 - 0.65);
    avatarTargetXPercent = 18 - 34 * t;
    avatarTargetScale = 1.0;
  } else {
    // 5. CONNECT: Recenter
    const t = (p - 0.85) / (1.0 - 0.85);
    avatarTargetXPercent = -16 * (1 - t);
    avatarTargetScale = 1.02;
  }

  // Subtle breathing idle animation
  const breathY = Math.sin(time * 1.5) * 4;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#07090e]">
      {/* 1. LAYER: Refined Studio Lighting Rig (Responsive to Mouse Parallax) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Key Slate/Blue Ambient Studio Light */}
        <div
          className="absolute rounded-full blur-[120px] pointer-events-none transition-transform duration-500 ease-out"
          style={{
            width: 'clamp(380px, 45vw, 680px)',
            height: 'clamp(380px, 45vw, 680px)',
            top: '20%',
            left: '50%',
            transform: `translate(calc(-50% + ${mouse.x * 40}px), calc(-50% + ${mouse.y * 25}px))`,
            background: 'radial-gradient(circle, rgba(100, 127, 168, 0.22) 0%, rgba(10, 14, 26, 0.05) 60%, transparent 80%)',
          }}
        />

        {/* Low Floor Fill */}
        <div
          className="absolute inset-x-0 bottom-0 h-[45vh] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 100%, rgba(15, 20, 32, 0.6) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* 2. LAYER: Perspective 3D Floor Grid with Horizon Fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-[38vh] overflow-hidden opacity-20 pointer-events-none"
        style={{ perspective: '600px' }}
      >
        <div
          className="w-[200%] h-[200%] -left-[50%] absolute transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(68deg) translateZ(0) translateY(${mouse.y * 8}px) translateX(${mouse.x * -12}px)`,
            backgroundImage: `
              linear-gradient(to right, rgba(148, 163, 184, 0.15) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(148, 163, 184, 0.15) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 75%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 75%)',
          }}
        />
      </div>

      {/* 3. LAYER: Ambient Dust Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-80"
      />

      {/* 4. LAYER: Avatar Character Stage */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ perspective: '1000px' }}
      >
        <div
          className="relative transition-all duration-700 ease-out flex items-center justify-center"
          style={{
            transform: `
              translateX(${avatarTargetXPercent}vw)
              translateY(${breathY + mouse.y * 8}px)
              scale(${avatarTargetScale})
              rotateY(${mouse.x * 5}deg)
              rotateX(${-mouse.y * 3}deg)
            `,
            width: 'clamp(320px, 40vw, 540px)',
            height: 'clamp(420px, 56vh, 720px)',
          }}
        >
          {/* High-Resolution Avatar Portrait Visual */}
          <img
            src="/reference_avatar.png"
            alt="Karri Ganesh Ram Kiran Reddy Avatar"
            className="w-full h-full object-contain filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 0%, black 84%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 84%, transparent 100%)',
            }}
          />

          {/* Floor Shadow */}
          <div
            className="absolute bottom-2 inset-x-12 h-8 rounded-full blur-md bg-black/70 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
