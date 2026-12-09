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

  // Universal 2D Canvas Stardust Particles + Cap Shatter Effect for White Theme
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

    const particleCount = 40;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.0 + 1.0,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.25 - 0.05,
      alpha: Math.random() * 0.25 + 0.1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const shardCount = 65;
    const shards = Array.from({ length: shardCount }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4.5 + 2.0;
      return {
        x: 0,
        y: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 16 + 6,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mousePixelX = (mouse.x + 1) * 0.5 * width;
      const mousePixelY = (-mouse.y + 1) * 0.5 * height;

      // Render floating micro-dust in soft slate for white theme
      particles.forEach((p) => {
        p.x += p.vx + mouse.x * 0.1;
        p.y += p.vy;
        p.pulse += 0.015;

        const dx = p.x - mousePixelX;
        const dy = p.y - mousePixelY;
        const dist = Math.hypot(dx, dy);
        if (dist < 100 && dist > 1) {
          const force = (100 - dist) / 100;
          p.x += (dx / dist) * force * 2.0;
          p.y += (dy / dist) * force * 2.0;
        }

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const currentAlpha = p.alpha * (0.7 + Math.sin(p.pulse) * 0.3);
        ctx.fillStyle = `rgba(100, 116, 139, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Render 2D Cap Shatter shards when near end of page
      const p = Math.min(Math.max(scrollProgress, 0), 1);
      if (p >= 0.90) {
        const shatterT = Math.min(Math.max((p - 0.90) / 0.10, 0), 1);
        const centerX = width * 0.5;
        const centerY = height * 0.45;
        const alpha = Math.max(0, 1.0 - shatterT);

        ctx.save();
        shards.forEach((s) => {
          const curX = centerX + s.vx * shatterT * 130;
          const curY = centerY + s.vy * shatterT * 130;
          const curRot = s.rot + s.vrot * shatterT * 25;
          const curSize = s.size * Math.max(0, 1.0 - shatterT * 1.25);

          ctx.save();
          ctx.translate(curX, curY);
          ctx.rotate(curRot);
          ctx.fillStyle = `rgba(15, 23, 42, ${alpha})`;
          ctx.strokeStyle = `rgba(2, 132, 199, ${alpha * 0.8})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-curSize * 0.5, -curSize * 0.5);
          ctx.lineTo(curSize * 0.5, -curSize * 0.2);
          ctx.lineTo(0, curSize * 0.6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        });
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [mouse.x, mouse.y, scrollProgress]);

  const p = Math.min(Math.max(scrollProgress, 0), 1);

  let avatarTargetXPercent = 0;
  let avatarTargetScale = 1.0;
  let avatarOpacity = 1.0;

  if (p < 0.14) {
    avatarTargetXPercent = 14;
    avatarTargetScale = 1.0;
  } else if (p < 0.38) {
    const t = (p - 0.14) / (0.38 - 0.14);
    avatarTargetXPercent = 14 - 34 * t;
    avatarTargetScale = 0.98;
  } else if (p < 0.65) {
    const t = (p - 0.38) / (0.65 - 0.38);
    avatarTargetXPercent = -20 + 38 * t;
    avatarTargetScale = 0.98;
  } else if (p < 0.84) {
    const t = (p - 0.65) / (0.84 - 0.65);
    avatarTargetXPercent = 18 - 36 * t;
    avatarTargetScale = 1.0;
  } else {
    avatarTargetXPercent = 0;
    avatarTargetScale = 0.88;
    avatarOpacity = 0.5;
  }

  const breathY = Math.sin(time * 1.5) * 4;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#ffffff]">
      {/* Refined Studio Ambient Glow for White Theme */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full blur-[140px] pointer-events-none transition-transform duration-500 ease-out"
          style={{
            width: 'clamp(400px, 50vw, 750px)',
            height: 'clamp(400px, 50vw, 750px)',
            top: '20%',
            left: '50%',
            transform: `translate(calc(-50% + ${mouse.x * 40}px), calc(-50% + ${mouse.y * 25}px))`,
            background: 'radial-gradient(circle, rgba(226, 232, 240, 0.6) 0%, rgba(248, 250, 252, 0.2) 60%, transparent 80%)',
          }}
        />
      </div>

      {/* Perspective Floor Grid in Soft Platinum */}
      <div
        className="absolute inset-x-0 bottom-0 h-[38vh] overflow-hidden opacity-30 pointer-events-none"
        style={{ perspective: '600px' }}
      >
        <div
          className="w-[200%] h-[200%] -left-[50%] absolute transition-transform duration-300 ease-out"
          style={{
            transform: `rotateX(68deg) translateZ(0) translateY(${mouse.y * 8}px) translateX(${mouse.x * -12}px)`,
            backgroundImage: `
              linear-gradient(to right, rgba(148, 163, 184, 0.2) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(148, 163, 184, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 80%)',
          }}
        />
      </div>

      {/* Ambient Micro-Dust Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none opacity-80"
      />

      {/* Avatar Character Stage */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ perspective: '1000px', opacity: avatarOpacity }}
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
          <img
            src="/reference_avatar.png"
            alt="Karri Ganesh Ram Kiran Reddy Avatar"
            className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.18)]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
            }}
          />

          <div
            className="absolute bottom-2 inset-x-12 h-8 rounded-full blur-md bg-neutral-900/10 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
