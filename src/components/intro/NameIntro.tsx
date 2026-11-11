import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { sound } from '../../utils/sound';

// ============================================================================
// CINEMATIC SLOW-MOTION CONFIGURATION
// Tuned for luxurious, measured pacing so the visitor can savor every letter & droplet
// ============================================================================
export const INTRO_CONFIG = {
  // Visual Styling & Colors
  backgroundColor: '#050505',
  accentColor: '#647FA8',
  letterColors: {
    baseText: '#ffffff',
    gradientStart: '#ffffff',
    gradientMid1: '#d8e1ee',
    gradientMid2: '#7386a3',
    gradientDark: '#1e293b',
    gradientEnd: '#f1f5f9',
    glowColor: 'rgba(100, 127, 168, 0.45)',
    dropletColor: '#cbd5e1',
  },
  letterFont: '"Space Grotesk", "Inter", -apple-system, sans-serif',

  // Animation Timings (in seconds) - Slow, cinematic, elegant pacing
  animationDuration: 6.2,       // Total flight, liquid merge, collision, and assembly
  introHoldDuration: 3.2,       // Generous hold on assembled name before transition
  
  // Physics & Liquid-Solid Material Intensities
  liquidIntensity: 1.0,         // Multiplier for goo meniscus, stretch & droplets (75% solid / 25% liquid)
  collisionIntensity: 0.9,      // Multiplier for squash/stretch and screen shake
  springStrength: 0.75,         // Silkier, slower spring settle
};

interface NameIntroProps {
  onComplete: () => void;
}

interface LetterItem {
  char: string;
  wordIdx: number;       // 0 for KIRAN, 1 for REDDY
  letterIdx: number;     // 0 to 4
  globalIdx: number;     // 0 to 9
  startOffsetX: number;  // px offset from slot at start
  startOffsetY: number;  // px offset from slot at start
  startRot: number;      // initial rotation in degrees
  delay: number;
  currentX: number;
  currentY: number;
  currentRot: number;
  scaleX: number;
  scaleY: number;
  opacity: number;
}

interface Droplet {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
}

export function NameIntro({ onComplete }: NameIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isSettled, setIsSettled] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [screenShake, setScreenShake] = useState({ x: 0, y: 0 });
  const [droplets, setDroplets] = useState<Droplet[]>([]);
  const [filterBlur, setFilterBlur] = useState(4.5);
  const [holdProgress, setHoldProgress] = useState(0);

  // Check prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (media.matches) {
        setIsReducedMotion(true);
        setIsSettled(true);
      }
    }
  }, []);

  // Letters of "KIRAN REDDY" (10 letters total)
  const initialLetters = useMemo<LetterItem[]>(() => {
    const word1 = ['K', 'I', 'R', 'A', 'N'];
    const word2 = ['R', 'E', 'D', 'D', 'Y'];

    const w = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const h = typeof window !== 'undefined' ? window.innerHeight : 800;

    // Measured, graceful launch offsets with wider delay spacing
    const launchOffsets = [
      // KIRAN
      { x: -w * 0.75, y: -h * 0.7, rot: -180, delay: 0.10 },
      { x: -w * 0.25, y: -h * 0.85, rot: 130, delay: 0.28 },
      { x: -w * 0.7,  y: h * 0.8,  rot: -210, delay: 0.46 },
      { x: w * 0.35,  y: -h * 0.8, rot: 150,  delay: 0.64 },
      { x: -w * 0.15, y: h * 0.85, rot: -140, delay: 0.82 },
      // REDDY
      { x: w * 0.7,   y: h * 0.8,  rot: 200,  delay: 1.00 },
      { x: -w * 0.55, y: -h * 0.8, rot: -120, delay: 1.18 },
      { x: -w * 0.3,  y: h * 0.85, rot: 160,  delay: 1.36 },
      { x: w * 0.75,  y: -h * 0.7, rot: -190, delay: 1.54 },
      { x: w * 0.85,  y: h * 0.2,  rot: 230,  delay: 1.72 },
    ];

    const result: LetterItem[] = [];

    word1.forEach((char, idx) => {
      const cfg = launchOffsets[idx];
      result.push({
        char,
        wordIdx: 0,
        letterIdx: idx,
        globalIdx: idx,
        startOffsetX: cfg.x,
        startOffsetY: cfg.y,
        startRot: cfg.rot,
        delay: cfg.delay,
        currentX: cfg.x,
        currentY: cfg.y,
        currentRot: cfg.rot,
        scaleX: 1,
        scaleY: 1,
        opacity: 0,
      });
    });

    word2.forEach((char, idx) => {
      const cfg = launchOffsets[5 + idx];
      result.push({
        char,
        wordIdx: 1,
        letterIdx: idx,
        globalIdx: 5 + idx,
        startOffsetX: cfg.x,
        startOffsetY: cfg.y,
        startRot: cfg.rot,
        delay: cfg.delay,
        currentX: cfg.x,
        currentY: cfg.y,
        currentRot: cfg.rot,
        scaleX: 1,
        scaleY: 1,
        opacity: 0,
      });
    });

    return result;
  }, []);

  const [letters, setLetters] = useState<LetterItem[]>(initialLetters);

  // Transition into dashboard gracefully
  const handleProceed = useCallback(() => {
    if (isFadingOut) return;
    sound.playClick();
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete();
    }, 850);
  }, [isFadingOut, onComplete]);

  // Keyboard shortcut: Escape or Enter skips/proceeds
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        handleProceed();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleProceed]);

  // 60 FPS Cinematic Slow-Motion Physics Loop
  useEffect(() => {
    if (isReducedMotion) return;

    let animId: number;
    const startTime = performance.now();
    let collisionTriggered = false;

    // Droplets for collision impact
    const initDroplets: Droplet[] = [];
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const speed = 2.2 + Math.random() * 3.5;
      initDroplets.push({
        id: i,
        x: 0,
        y: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 4,
        opacity: 0,
      });
    }

    const animate = (currentTime: number) => {
      const elapsed = (currentTime - startTime) / 1000;
      const totalDur = INTRO_CONFIG.animationDuration;
      const progress = Math.min(elapsed / totalDur, 1);

      // Collision trigger around 3.0s (slower, deliberate arrival)
      if (elapsed > 3.0 && !collisionTriggered) {
        collisionTriggered = true;

        if (INTRO_CONFIG.collisionIntensity > 0) {
          const shakeMag = 2.2 * INTRO_CONFIG.collisionIntensity;
          setScreenShake({
            x: (Math.random() - 0.5) * shakeMag,
            y: (Math.random() - 0.5) * shakeMag,
          });
          setTimeout(() => setScreenShake({ x: 0, y: 0 }), 200);
        }

        // Activate droplets
        initDroplets.forEach((d) => {
          d.opacity = 0.85;
          d.x = (Math.random() - 0.5) * 25;
          d.y = (Math.random() - 0.5) * 18;
        });
      }

      // Droplets physics
      if (collisionTriggered) {
        initDroplets.forEach((d) => {
          d.x += d.vx;
          d.y += d.vy;
          d.vx *= 0.92;
          d.vy *= 0.92;
          d.opacity = Math.max(0, d.opacity - 0.015);
        });
        setDroplets([...initDroplets]);
      }

      // SVG Filter Blur: High during flight, eases gently to 0 at rest
      if (progress < 0.6) {
        setFilterBlur(4.5 * INTRO_CONFIG.liquidIntensity);
      } else {
        const settleP = (progress - 0.6) / 0.4;
        const blur = (4.5 - settleP * 4.5) * INTRO_CONFIG.liquidIntensity;
        setFilterBlur(Math.max(0, blur));
      }

      // Update letters
      setLetters((prev) =>
        prev.map((letObj) => {
          const localElapsed = Math.max(0, elapsed - letObj.delay);
          // Generous flight duration: 2.6s (was 1.3s)
          const flightDuration = 2.6;
          const flightProgress = Math.min(localElapsed / flightDuration, 1);

          let curX = letObj.startOffsetX;
          let curY = letObj.startOffsetY;
          let curRot = letObj.startRot;
          let curScaleX = 1;
          let curScaleY = 1;
          const curOpacity = Math.min(flightProgress * 2.8, 1);

          if (elapsed < 3.0) {
            // Phase 1: Slow, majestic curving flight toward center cluster
            const easeIn = Math.pow(flightProgress, 2.0);

            // Collide toward center area with gentle harmonic sway
            const clusterX = (letObj.letterIdx - 2) * 8 + Math.sin(localElapsed * 4) * 8;
            const clusterY = (letObj.wordIdx === 0 ? -12 : 12) + Math.cos(localElapsed * 5) * 6;

            curX = letObj.startOffsetX + (clusterX - letObj.startOffsetX) * easeIn;
            curY = letObj.startOffsetY + (clusterY - letObj.startOffsetY) * easeIn;
            curRot = letObj.startRot * (1 - easeIn * 0.75);

            // Fluid stretch along trajectory
            const stretch = Math.sin(flightProgress * Math.PI) * 0.08 * INTRO_CONFIG.liquidIntensity;
            curScaleX = 1 + stretch;
            curScaleY = 1 - stretch * 0.4;
          } else {
            // Phase 2 & 3: Gentle bounce out of collision and silk-smooth spring settle
            const settleElapsed = elapsed - 3.0;
            const omega = 6.8 * INTRO_CONFIG.springStrength;
            const zeta = 0.64; // Damping ratio
            const springDecay = Math.exp(-zeta * omega * settleElapsed);
            const springFactor = 1 - springDecay * Math.cos(omega * settleElapsed);

            const clusterX = (letObj.letterIdx - 2) * 8;
            const clusterY = letObj.wordIdx === 0 ? -12 : 12;

            curX = clusterX * (1 - Math.min(springFactor, 1));
            curY = clusterY * (1 - Math.min(springFactor, 1));
            curRot = letObj.startRot * 0.25 * springDecay;

            // Liquid-solid impact squash and stretch
            const impactRipple = Math.sin(settleElapsed * 10) * springDecay * INTRO_CONFIG.collisionIntensity;
            curScaleX = 1 - impactRipple * 0.15;
            curScaleY = 1 + impactRipple * 0.12;
          }

          // Complete settling
          if (progress >= 0.98) {
            curX = 0;
            curY = 0;
            curRot = 0;
            curScaleX = 1;
            curScaleY = 1;
          }

          return {
            ...letObj,
            currentX: curX,
            currentY: curY,
            currentRot: curRot,
            scaleX: curScaleX,
            scaleY: curScaleY,
            opacity: curOpacity,
          };
        })
      );

      // Check if settled
      if (progress >= 1.0) {
        setIsSettled(true);
        // Track hold progress visually
        const holdStart = currentTime;
        const holdDur = INTRO_CONFIG.introHoldDuration * 1000;

        const holdTick = (t: number) => {
          const hElapsed = t - holdStart;
          setHoldProgress(Math.min(hElapsed / holdDur, 1));
          if (hElapsed >= holdDur) {
            handleProceed();
          } else {
            animId = requestAnimationFrame(holdTick);
          }
        };
        animId = requestAnimationFrame(holdTick);
      } else {
        animId = requestAnimationFrame(animate);
      }
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isReducedMotion, handleProceed]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 flex flex-col justify-between overflow-hidden select-none transition-opacity duration-1000 ease-out ${
        isFadingOut ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100 scale-100'
      }`}
      style={{
        backgroundColor: INTRO_CONFIG.backgroundColor,
        transform: `translate(${screenShake.x}px, ${screenShake.y}px)`,
        fontFamily: INTRO_CONFIG.letterFont,
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Kiran Reddy Intro"
    >
      {/* Hidden Accessible H1 for Screen Readers */}
      <h1 className="sr-only">Kiran Reddy</h1>

      {/* SVG Goo Filter for 75% Solid / 25% Liquid Meniscus */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="liquid-goo-filter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation={filterBlur} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 19 -9"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" mode="normal" />
          </filter>
        </defs>
      </svg>

      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[140px] opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(100, 127, 168, 0.4) 0%, transparent 70%)',
          }}
        />
        {/* Subtle Horizon Floor Grid */}
        <div
          className="absolute inset-x-0 bottom-0 h-48 opacity-15"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(100, 127, 168, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(100, 127, 168, 0.2) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg)',
          }}
        />
      </div>

      {/* Top Header: Branding & Instant Skip */}
      <header className="relative z-20 flex justify-between items-center px-8 py-7">
        <div className="flex items-center space-x-2.5">
          <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
            CREATIVE TECHNOLOGIST // 2026
          </span>
        </div>

        {/* Skip Button */}
        <button
          onClick={handleProceed}
          className="group flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel border border-white/10 hover:border-white/25 text-neutral-400 hover:text-white transition-all text-xs font-mono cursor-pointer"
        >
          <span>SKIP [ESC]</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </header>

      {/* Main Assembly Stage */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4">
        {/* Splashing Liquid Droplets Container */}
        {droplets.length > 0 && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {droplets.map((d) => (
              <div
                key={d.id}
                className="absolute rounded-full"
                style={{
                  width: `${d.size}px`,
                  height: `${d.size}px`,
                  transform: `translate(${d.x}px, ${d.y}px)`,
                  backgroundColor: INTRO_CONFIG.letterColors.dropletColor,
                  opacity: d.opacity,
                  boxShadow: '0 0 10px rgba(100, 127, 168, 0.5)',
                }}
              />
            ))}
          </div>
        )}

        {/* EXACT NAME ASSEMBLY: KIRAN REDDY */}
        <div
          className="relative flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 md:gap-14"
          style={{
            filter: isSettled ? 'none' : 'url(#liquid-goo-filter)',
          }}
        >
          {/* Word 1: KIRAN (5 Letters: K - I - R - A - N) */}
          <div className="flex items-center justify-center space-x-2 sm:space-x-3 md:space-x-4">
            {letters
              .filter((l) => l.wordIdx === 0)
              .map((l) => (
                <div
                  key={`word1-${l.globalIdx}`}
                  className={`relative flex items-center justify-center font-bold font-display select-none ${
                    isSettled ? 'liquid-shimmer-active' : ''
                  }`}
                  style={{
                    width: 'clamp(40px, 7.5vw, 76px)',
                    height: 'clamp(56px, 10vw, 100px)',
                    fontSize: 'clamp(2.75rem, 6.5vw, 5.5rem)',
                    transform: isReducedMotion
                      ? 'none'
                      : `translate3d(${l.currentX}px, ${l.currentY}px, 0px) rotate(${l.currentRot}deg) scale(${l.scaleX}, ${l.scaleY})`,
                    opacity: isReducedMotion ? 1 : l.opacity,
                    willChange: 'transform, opacity',
                  }}
                >
                  <span className="liquid-chrome-text leading-none">{l.char}</span>
                </div>
              ))}
          </div>

          {/* Word 2: REDDY (5 Letters: R - E - D - D - Y) */}
          <div className="flex items-center justify-center space-x-2 sm:space-x-3 md:space-x-4">
            {letters
              .filter((l) => l.wordIdx === 1)
              .map((l) => (
                <div
                  key={`word2-${l.globalIdx}`}
                  className={`relative flex items-center justify-center font-bold font-display select-none ${
                    isSettled ? 'liquid-shimmer-active' : ''
                  }`}
                  style={{
                    width: 'clamp(40px, 7.5vw, 76px)',
                    height: 'clamp(56px, 10vw, 100px)',
                    fontSize: 'clamp(2.75rem, 6.5vw, 5.5rem)',
                    transform: isReducedMotion
                      ? 'none'
                      : `translate3d(${l.currentX}px, ${l.currentY}px, 0px) rotate(${l.currentRot}deg) scale(${l.scaleX}, ${l.scaleY})`,
                    opacity: isReducedMotion ? 1 : l.opacity,
                    willChange: 'transform, opacity',
                  }}
                >
                  <span className="liquid-chrome-text leading-none">{l.char}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Subtitle tag fading in once assembled */}
        <div
          className={`mt-6 flex flex-col items-center space-y-1.5 text-center transition-all duration-700 ${
            isSettled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-xs sm:text-sm font-mono tracking-widest text-accent-blue-bright uppercase font-semibold">
            KARRI GANESH RAM KIRAN REDDY
          </span>
          <span className="text-sm sm:text-base font-light text-neutral-200">
            AI/ML Engineer &bull; Generative AI Developer &bull; Full-Stack Engineer
          </span>
          <span className="text-[11px] font-mono text-neutral-400">
            Building Intelligent Systems &bull; Developing AI-Powered Products &bull; Solving Real-World Problems
          </span>
        </div>
      </main>

      {/* Bottom Footer: Enter Portfolio Button & Progress Bar */}
      <footer className="relative z-20 flex flex-col sm:flex-row justify-between items-center px-8 py-8 gap-4">
        {/* Subtle auto-advance progress line */}
        <div className="w-36 h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full bg-accent-blue-bright transition-all duration-100 ease-linear rounded-full"
            style={{ width: `${holdProgress * 100}%` }}
          />
        </div>

        {/* Enter Dashboard Button */}
        <button
          onClick={handleProceed}
          className="group flex items-center space-x-3 px-7 py-3.5 rounded-full bg-white hover:bg-neutral-200 text-black font-semibold text-xs tracking-wider uppercase transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] cursor-pointer focus:outline-none"
        >
          <Sparkles className="w-3.5 h-3.5 text-accent-blue" />
          <span>ENTER PORTFOLIO</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </footer>
    </div>
  );
}
