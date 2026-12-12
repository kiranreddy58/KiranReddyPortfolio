import { useEffect, useRef, useState } from 'react';

interface CursorParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
}

const PARTICLE_COLORS = ['#C86D51', '#DF8265', '#E5A08C', '#1C1917'];
const MAX_PARTICLES = 42;
const BUBBLE_SIZE = 104;
const BUBBLE_HALF = BUBBLE_SIZE / 2;
const ZOOM_SCALE = 1.38;

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const liquidRef = useRef<HTMLDivElement>(null);
  const zoomLayerRef = useRef<HTMLDivElement>(null);
  const zoomTextRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const activeTextElRef = useRef<HTMLElement | null>(null);
  const activeRectRef = useRef<DOMRect | null>(null);

  const [isPointer, setIsPointer] = useState(false);
  const [hasTextZoom, setHasTextZoom] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let targetX = -200;
    let targetY = -200;
    let liquidX = -200;
    let liquidY = -200;
    let prevX = -200;
    let prevY = -200;
    let phase = 0;
    let animId: number;
    const particles: CursorParticle[] = [];

    const spawnParticles = (x: number, y: number, vx: number, vy: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) {
          particles.shift();
        }
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.45 + Math.random() * 1.5;
        particles.push({
          x: x + (Math.random() - 0.5) * 20,
          y: y + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed - vx * 0.04,
          vy: Math.sin(angle) * speed - vy * 0.04,
          radius: 1.5 + Math.random() * 2.5,
          alpha: 0.78 + Math.random() * 0.22,
          decay: 0.02 + Math.random() * 0.018,
          color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
        });
      }
    };

    const syncHoveredText = (target: HTMLElement | null) => {
      // Prefer block-level text containers (h1-h4, p, li, blockquote) over inline spans inside them
      const blockText = target?.closest('h1, h2, h3, h4, p, blockquote, li') as HTMLElement | null;
      const fallbackSpan =
        !blockText && target?.closest('span')
          ? (target.closest('span') as HTMLElement)
          : null;
      const textEl = blockText || fallbackSpan;

      if (!textEl || !textEl.textContent?.trim() || textEl.closest('[data-no-text-zoom]')) {
        activeTextElRef.current = null;
        activeRectRef.current = null;
        setHasTextZoom((prev) => (prev ? false : prev));
        return;
      }

      const rect = textEl.getBoundingClientRect();
      activeRectRef.current = rect;

      if (activeTextElRef.current !== textEl && zoomTextRef.current) {
        activeTextElRef.current = textEl;
        const cs = window.getComputedStyle(textEl);
        const z = zoomTextRef.current;
        z.textContent = textEl.textContent;
        z.style.width = `${rect.width}px`;
        z.style.fontFamily = cs.fontFamily;
        z.style.fontSize = cs.fontSize;
        z.style.fontWeight = cs.fontWeight;
        z.style.lineHeight = cs.lineHeight;
        z.style.letterSpacing = cs.letterSpacing;
        z.style.textTransform = cs.textTransform;
        z.style.textAlign = cs.textAlign;
        z.style.color = cs.color;
        z.style.padding = cs.padding;
      }

      setHasTextZoom((prev) => (prev ? prev : true));
    };

    const onMouseMove = (e: MouseEvent) => {
      const dx = prevX < 0 ? 0 : e.clientX - prevX;
      const dy = prevY < 0 ? 0 : e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      targetX = e.clientX;
      targetY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      setIsVisible((prev) => (prev ? prev : true));

      const speed = Math.hypot(dx, dy);
      if (speed > 2) {
        spawnParticles(targetX, targetY, dx, dy, speed > 16 ? 3 : 1);
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target &&
          (target.tagName === 'BUTTON' ||
            target.tagName === 'A' ||
            target.closest('button') ||
            target.closest('a') ||
            target.getAttribute('role') === 'button' ||
            target.classList.contains('cursor-pointer'))
      );
      setIsPointer((prev) => (prev === interactive ? prev : interactive));

      syncHoveredText(target);
    };

    const tick = () => {
      phase += 0.055;

      // Fluid spring follow for the liquid bubble
      const vx = targetX - liquidX;
      const vy = targetY - liquidY;
      liquidX += vx * 0.2;
      liquidY += vy * 0.2;

      if (liquidRef.current) {
        const velocity = Math.min(Math.hypot(vx, vy), 55);
        const angleDeg = (Math.atan2(vy, vx) * 180) / Math.PI;
        const stretch = 1 + velocity * 0.0055;
        const squash = 1 / Math.sqrt(stretch);

        // Organic morphing liquid droplet radii
        const r1 = 48 + Math.sin(phase) * 7;
        const r2 = 52 + Math.cos(phase * 1.2) * 7;
        const r3 = 46 + Math.sin(phase * 0.9 + 1.2) * 7;
        const r4 = 54 + Math.cos(phase * 1.1 + 2.1) * 7;

        liquidRef.current.style.borderRadius = `${r1}% ${100 - r1}% ${r2}% ${100 - r2}% / ${r3}% ${r4}% ${100 - r4}% ${100 - r3}%`;
        liquidRef.current.style.transform = `translate3d(${liquidX}px, ${liquidY}px, 0) translate(-50%, -50%) rotate(${angleDeg}deg) scale(${stretch}, ${squash})`;

        // Counter-rotate inner zoom layer so magnified text stays upright
        if (zoomLayerRef.current) {
          zoomLayerRef.current.style.transform = `scale(${1 / stretch}, ${1 / squash}) rotate(${-angleDeg}deg)`;
        }
      }

      // Position zoomed text inside the bubble relative to current cursor
      if (zoomTextRef.current && activeRectRef.current) {
        const rect = activeRectRef.current;
        const relX = liquidX - rect.left;
        const relY = liquidY - rect.top;
        zoomTextRef.current.style.transform = `translate3d(${BUBBLE_HALF - relX * ZOOM_SCALE}px, ${BUBBLE_HALF - relY * ZOOM_SCALE}px, 0) scale(${ZOOM_SCALE})`;
      }

      // Render micro-particles around the mouse bubble
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.95;
          p.vy *= 0.95;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * p.alpha, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(tick);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
      setHasTextZoom(false);
    };
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    animId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-50 overflow-hidden hidden sm:block transition-opacity duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Subtle SVG liquid ripple filter for the bubble edge */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="cursor-liquid-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.03"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Micro-particles around the mouse */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

      {/* Liquid motion zoom bubble around the mouse */}
      <div
        ref={liquidRef}
        className={`fixed top-0 left-0 pointer-events-none overflow-hidden transition-[background-color,border-color,opacity] duration-200 ease-out ${
          hasTextZoom
            ? 'border-[1.5px] border-[#C86D51]/70 bg-[#FAF7F2]/92'
            : isPointer
            ? 'border-[1.5px] border-[#C86D51] bg-[#C86D51]/10'
            : 'border border-[#C86D51]/45 bg-[#FAF7F2]/12'
        }`}
        style={{
          width: `${BUBBLE_SIZE}px`,
          height: `${BUBBLE_SIZE}px`,
          backdropFilter: 'blur(1.5px) contrast(1.06) saturate(1.1)',
          boxShadow:
            'inset 0 0 22px rgba(200, 109, 81, 0.16), 0 12px 28px -8px rgba(28, 25, 23, 0.16)',
        }}
      >
        {/* Upright zoomed text mirror clipped inside the liquid bubble */}
        <div
          ref={zoomLayerRef}
          className={`absolute inset-0 pointer-events-none transition-opacity duration-150 ${
            hasTextZoom ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            ref={zoomTextRef}
            className="absolute top-0 left-0 origin-top-left select-none pointer-events-none whitespace-normal"
          />
        </div>
      </div>

      {/* Crisp center pinpoint */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#C86D51] pointer-events-none shadow-sm"
      />
    </div>
  );
}
