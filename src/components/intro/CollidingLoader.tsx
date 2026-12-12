import { useState, useEffect, useRef } from 'react';

interface CollidingLoaderProps {
  onComplete: () => void;
}

interface LetterConfig {
  char: string;
  isSpace?: boolean;
  startX: number;
  startY: number;
  startRot: number;
}

export function CollidingLoader({ onComplete }: CollidingLoaderProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [phase, setPhase] = useState<'incoming' | 'collided' | 'settled' | 'exiting'>('incoming');
  const [bounceActive, setBounceActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Target word: "K I R A N   R E D D Y"
  const letters: LetterConfig[] = [
    // KIRAN
    { char: 'K', startX: -950, startY: -700, startRot: -60 },
    { char: 'I', startX: 900, startY: -750, startRot: 50 },
    { char: 'R', startX: -850, startY: 700, startRot: -75 },
    { char: 'A', startX: 980, startY: 750, startRot: 65 },
    { char: 'N', startX: -800, startY: -650, startRot: 40 },
    // Space
    { char: ' ', isSpace: true, startX: 0, startY: 0, startRot: 0 },
    // REDDY
    { char: 'R', startX: 850, startY: -700, startRot: -45 },
    { char: 'E', startX: -900, startY: 650, startRot: 55 },
    { char: 'D', startX: 950, startY: 700, startRot: -70 },
    { char: 'D', startX: -980, startY: -750, startRot: 80 },
    { char: 'Y', startX: 900, startY: 800, startRot: -55 },
  ];

  useEffect(() => {
    let animId: number;
    let sparks: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
    }> = [];

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const triggerSparks = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const sparkColors = ['#C86D51', '#DF8265', '#B85D42', '#1C1917', '#E5A08C', '#FAF7F2'];

      for (let i = 0; i < 45; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 9 + 3.5;
        sparks.push({
          x: centerX + (Math.random() - 0.5) * 100,
          y: centerY + (Math.random() - 0.5) * 40,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 4.5 + 2.5,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
          alpha: 1.0,
          decay: Math.random() * 0.015 + 0.01,
        });
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.14;
        s.vx *= 0.97;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.size > 3.2) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(s.x - s.size * 2, s.y);
          ctx.lineTo(s.x + s.size * 2, s.y);
          ctx.moveTo(s.x, s.y - s.size * 2);
          ctx.lineTo(s.x, s.y + s.size * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    // Extended timeline: letters travel from corners, collide with impact, bounce, and settle smoothly
    const tStart = setTimeout(() => {
      setHasStarted(true);
    }, 60);

    // 1. Letters collide at 2400ms
    const tCollide = setTimeout(() => {
      setPhase('collided');
      setBounceActive(true);
      triggerSparks();
    }, 2400);

    // 2. Bounce settles at 3500ms
    const tSettle = setTimeout(() => {
      setPhase('settled');
      setBounceActive(false);
    }, 3500);

    // 3. Begin smooth exit at 5600ms
    const tExit = setTimeout(() => {
      setPhase('exiting');
    }, 5600);

    // 4. Complete at 6400ms
    const tComplete = setTimeout(() => {
      onComplete();
    }, 6400);

    return () => {
      clearTimeout(tStart);
      clearTimeout(tCollide);
      clearTimeout(tSettle);
      clearTimeout(tExit);
      clearTimeout(tComplete);
      cancelAnimationFrame(animId);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center select-none overflow-hidden transition-all duration-600 ease-out ${
        phase === 'exiting' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 bg-[#FAF7F2]'
      }`}
    >
      {/* Background Soft Warm Sheen */}
      <div className="absolute inset-0 bg-radial from-[#F2ECE2] via-[#FAF7F2] to-[#FAF7F2] pointer-events-none" />

      {/* Sparkle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-20"
      />

      {/* Center Stage Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4">
        {/* Letters Array with Collision Animation */}
        <div
          className={`flex items-center justify-center transition-transform duration-400 ${
            bounceActive ? 'scale-125' : 'scale-100'
          }`}
          style={{
            transitionTimingFunction: bounceActive
              ? 'cubic-bezier(0.34, 1.56, 0.64, 1)'
              : 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {letters.map((item, idx) => {
            if (item.isSpace) {
              return <div key={idx} className="w-4 sm:w-6" />;
            }

            const isArrived = hasStarted || phase !== 'incoming';

            return (
              <span
                key={idx}
                className="inline-block font-display font-black text-4xl sm:text-6xl md:text-7xl text-[#1C1917] tracking-tight"
                style={{
                  transform: isArrived
                    ? 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1)'
                    : `translate3d(${item.startX}px, ${item.startY}px, 0px) rotate(${item.startRot}deg) scale(0.3)`,
                  opacity: isArrived ? 1 : 0.35,
                  transition: `transform 2250ms cubic-bezier(0.18, 0.95, 0.28, 1.15), opacity 1200ms ease-out`,
                  transitionDelay: `${idx * 45}ms`,
                  filter: isArrived ? 'none' : 'blur(4px)',
                  textShadow: bounceActive
                    ? '0 0 35px rgba(200, 109, 81, 0.55), 0 0 70px rgba(223, 130, 101, 0.35)'
                    : 'none',
                }}
              >
                {item.char}
              </span>
            );
          })}
        </div>

        {/* Subtitle Reveal after Collision */}
        <div
          className={`mt-5 flex items-center space-x-2 transition-all duration-700 ${
            phase === 'settled' || phase === 'exiting'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-3'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C86D51] animate-pulse" />
          <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-[#78716C]">
            AI/ML Engineer &bull; Generative AI
          </span>
        </div>
      </div>
    </div>
  );
}
