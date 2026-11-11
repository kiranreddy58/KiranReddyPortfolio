import { useState, useRef, useCallback } from 'react';
import { Github, ExternalLink, ArrowUpRight, ArrowLeft, ArrowRight, Brain, Cpu, ShieldCheck, Activity, Award, Music, Network } from 'lucide-react';

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [cardTilt, setCardTilt] = useState<{ [id: string]: { x: number; y: number } }>({});
  const [cardSpotlight, setCardSpotlight] = useState<{ [id: string]: { x: number; y: number } }>({});

  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 });

  const projects = [
    {
      id: 'studybrain-ai',
      title: 'StudyBrain AI',
      subtitle: 'Personalized Multi-Modal AI Learning Assistant',
      categoryTag: 'GenAI & RAG Pipeline',
      icon: <Brain className="w-4 h-4 text-slate-200" />,
      timeline: 'Feb 2026 – Apr 2026',
      description:
        'Intelligent personal learning companion that ingests multi-modal educational materials (PDFs, notes, textbooks) and enables interactive AI question-answering, contextual document retrieval, and personalized learning workflows.',
      features: [
        'Multi-modal document ingestion & PyMuPDF chunking',
        'Sub-second RAG inference via Groq LLMs',
        'Semantic search via FAISS / ChromaDB vector embeddings',
        'Automated AI-generated chapter summaries & flashcards',
      ],
      metrics: ['Live in Production', 'Sub-second Groq Inference', 'FAISS Vector Search'],
      tags: ['React 19', 'FastAPI', 'Python', 'Groq LLMs', 'RAG', 'FAISS', 'MongoDB Atlas'],
      githubUrl: 'https://github.com/kiranreddy58/StudyBrain-AI',
      liveUrl: 'https://www.studybrainai.me',
      gradient: 'from-slate-900 via-[#0d121c] to-[#07090e]',
    },
    {
      id: 'banking-fraud-detection',
      title: 'Banking Fraud Detection Pipeline',
      subtitle: 'Machine Learning Financial Risk Diagnostics',
      categoryTag: 'ML & Imbalanced Data',
      icon: <ShieldCheck className="w-4 h-4 text-slate-200" />,
      timeline: 'Production Pipeline',
      description:
        'End-to-end banking fraud detection platform designed to detect fraudulent transactions in highly imbalanced financial datasets, prioritizing Precision-Recall diagnostics and explainable AI over raw accuracy alone.',
      features: [
        'Strict leakage-free preprocessing with outlier capping',
        'Class imbalance remediation with SMOTE',
        'Champion Random Forest: 0.9782 ROC-AUC & 99.94% accuracy',
        'SHAP feature importance analysis & FastAPI scoring',
      ],
      metrics: ['Champion RF ROC-AUC: 0.9782', 'LightGBM PR-AUC: 0.8018', 'Accuracy: 99.94%'],
      tags: ['Python', 'Scikit-learn', 'Random Forest', 'LightGBM', 'XGBoost', 'SMOTE', 'SHAP', 'FastAPI'],
      githubUrl: 'https://github.com/kiranreddy58/bank-fraud-detection',
      liveUrl: undefined,
      gradient: 'from-slate-900 via-[#0d121c] to-[#07090e]',
    },
    {
      id: 'predictive-maintenance',
      title: 'Predictive Maintenance AI System',
      subtitle: 'Industrial Machine Failure Prediction & Health Monitoring',
      categoryTag: 'Predictive AI & Explainability',
      icon: <Activity className="w-4 h-4 text-slate-200" />,
      timeline: 'Dec 2025 – Jan 2026',
      description:
        'Intelligent industrial predictive maintenance platform trained on the AI4I dataset to predict machinery failures before they occur and diagnose multi-class failure modes with explainable SHAP telemetry.',
      features: [
        'Multi-class failure diagnosis across wear, heat & power modes',
        'Real-time industrial sensor telemetry simulation',
        'Class imbalance remediation with SMOTE & Random Forest',
        'SHAP local & global interpretability dashboard',
      ],
      metrics: ['Accuracy: 98.05%', 'ROC-AUC: 0.97', 'Recall: 80.88%', 'F1-Score: 0.74'],
      tags: ['Python', 'FastAPI', 'React', 'XGBoost', 'SMOTE', 'SHAP', 'Pandas', 'Recharts'],
      githubUrl: 'https://github.com/kiranreddy58/Predictive_Maintenance_AI_For_Industrial_System',
      liveUrl: undefined,
      gradient: 'from-slate-900 via-[#0d121c] to-[#07090e]',
    },
    {
      id: 'recoverypilot-ai',
      title: 'RecoveryPilot AI',
      subtitle: 'Autonomous AI Revenue Recovery Control Tower',
      categoryTag: 'Razorpay Buildathon Track 03',
      icon: <Cpu className="w-4 h-4 text-slate-200" />,
      timeline: 'Razorpay Buildathon',
      description:
        'Intelligent revenue recovery platform that diagnoses failed payments, recommends optimal recovery strategies, and enforces deterministic business policy rules with Human-in-the-Loop workflows.',
      features: [
        'AI failed payment diagnosis & Expected Net Recovery',
        'Policy Guardian engine validating deterministic rules',
        'HMAC-SHA256 signature verified Razorpay webhooks',
        'Real-time streaming transaction monitor via SSE',
      ],
      metrics: ['HMAC-SHA256 Webhooks', 'Real-Time SSE', 'Human-in-the-Loop'],
      tags: ['FastAPI', 'Python', 'React', 'TypeScript', 'Groq LLMs', 'Gemini', 'Razorpay APIs', 'SQLAlchemy'],
      githubUrl: 'https://github.com/kiranreddy58/RecoveryPilot-AI',
      liveUrl: undefined,
      gradient: 'from-slate-900 via-[#0d121c] to-[#07090e]',
    },
    {
      id: 'tourist-safety',
      title: 'Smart Tourist Safety Monitoring',
      subtitle: 'Real-Time Incident Response & Geofencing System',
      categoryTag: 'SIH 2025 National Finalist',
      icon: <Award className="w-4 h-4 text-slate-200" />,
      timeline: 'SIH 2025 (SIH25002)',
      description:
        'National finalist smart tourist security application engineered to improve visitor safety through real-time GPS tracking, safe-zone geofencing, instant SOS alerts, and coordinated incident response dispatch.',
      features: [
        'One-touch SOS emergency broadcast with live coordinates',
        'Safe-zone geofencing & hazard breach warnings',
        'Authority command center with live Socket.IO coordination',
        'Secured with JWT authentication and relational Sequelize database',
      ],
      metrics: ['SIH 2025 Finalist', 'Team Lead Role', 'Rank 11 / 200+ Teams'],
      tags: ['React.js', 'Node.js', 'Express.js', 'Socket.IO', 'SQLite', 'Sequelize', 'JWT'],
      githubUrl: 'https://github.com/kiranreddy58/tourist_safety',
      liveUrl: undefined,
      gradient: 'from-slate-900 via-[#0d121c] to-[#07090e]',
    },
    {
      id: 'ai-music-remix',
      title: 'AI Music Remix System',
      subtitle: 'Mood-Based Audio Transformation & Synthesis',
      categoryTag: 'Audio DSP & Generative AI',
      icon: <Music className="w-4 h-4 text-slate-200" />,
      timeline: 'Sep 2025 – Oct 2025',
      description:
        'Full-stack audio remix application enabling users to upload music tracks and transform them dynamically using mood classification, digital signal processing, and AI generative audio models.',
      features: [
        'Dynamic tempo, pitch and intensity modification via Librosa',
        'OpenAI Whisper speech recognition for lyrical mood inference',
        'Meta MusicGen audio synthesis pipeline integration',
        'Automated remix stems generation & FFmpeg media transcode',
      ],
      metrics: ['FFmpeg DSP Pipelines', 'OpenAI Whisper', 'Meta MusicGen'],
      tags: ['React', 'Vite', 'Python', 'FastAPI', 'Node.js', 'FFmpeg', 'Librosa', 'Whisper'],
      githubUrl: 'https://github.com/kiranreddy58/AI_MUSIC_REMIX',
      liveUrl: undefined,
      gradient: 'from-slate-900 via-[#0d121c] to-[#07090e]',
    },
    {
      id: 'unihub',
      title: 'UniHub Ecosystem',
      subtitle: 'Student, College & Corporate Collaborative Platform',
      categoryTag: 'Full-Stack Architecture',
      icon: <Network className="w-4 h-4 text-slate-200" />,
      timeline: 'Startup Prototype',
      description:
        'Startup-oriented platform connecting students, academic institutions, and corporate recruiters through unified dedicated portals and streamlined campus opportunity workflows.',
      features: [
        'Triple-portal modular architecture: Student, College, Company',
        'Centralized campus drives & verified student profiles',
        'Cloud-synced database schemas with PostgreSQL backends',
      ],
      metrics: ['Triple Portal Architecture', 'Cloud Synchronized'],
      tags: ['React.js', 'Node.js', 'PostgreSQL', 'Firebase', 'REST APIs', 'Express.js'],
      githubUrl: 'https://github.com/kiranreddy58/unihub-frontend',
      liveUrl: undefined,
      gradient: 'from-slate-900 via-[#0d121c] to-[#07090e]',
    },
  ];

  const additionalProjects = [
    { name: 'Personal Portfolio', url: 'https://github.com/kiranreddy58/kiran_portfolio', desc: 'Modern responsive developer portfolio showcase' },
    { name: 'Real-Time Chat Application', url: 'https://github.com/kiranreddy58/chat_application', desc: 'Instant WebSocket communication with rooms' },
    { name: 'Quiz Application', url: 'https://github.com/kiranreddy58/quiz_application', desc: 'Interactive assessment app with live scores' },
    { name: 'Online Resume Builder', url: 'https://github.com/kiranreddy58/online_resume_builder', desc: 'Dynamic resume generation with templates' },
    { name: 'Cognitive Routing RAG', url: 'https://github.com/kiranreddy58/Cognitive-Routing-RAG', desc: 'Smart intent routing for LLM RAG pipelines' },
    { name: 'LLM Review Engine', url: 'https://github.com/kiranreddy58/llm_review', desc: 'Automated code review & prompt evaluation tooling' },
    { name: 'Nero Code', url: 'https://github.com/kiranreddy58/nero-code', desc: 'Developer utility tools & algorithms sandbox' },
    { name: 'E-Learning Platform UI', url: 'https://github.com/kiranreddy58/e-learn-platform-ui', desc: 'Modern e-learning dashboard & course UI' },
  ];

  // Mouse Wheel horizontal scroll handler
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (trackRef.current && Math.abs(e.deltaY) > 0) {
      trackRef.current.scrollLeft += e.deltaY * 1.1;
    }
  };

  // Drag-to-scroll handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
      return;
    }
    if (!trackRef.current) return;
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    trackRef.current.scrollLeft = dragStartRef.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const scrollTrack = (direction: 'left' | 'right') => {
    if (trackRef.current) {
      const scrollAmount = 400;
      trackRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Card cursor 3D tilt tracking
  const handleCardMouseMove = useCallback((id: string, e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCardSpotlight((prev) => ({ ...prev, [id]: { x, y } }));

    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    setCardTilt((prev) => ({
      ...prev,
      [id]: {
        x: -normY * 5.0,
        y: normX * 5.0,
      },
    }));
  }, []);

  return (
    <section
      id="projects"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 max-w-7xl mx-auto z-10"
    >
      {/* Section Header & Track Navigation Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
            Featured AI Products &amp; Systems
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
            Flagship Projects
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-xl">
            Interactive horizontal gallery. Hover over any card to inspect architecture. Use trackpad, scroll wheel, or drag to explore.
          </p>
        </div>

        {/* Track Left/Right Arrows */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => scrollTrack('left')}
            className="p-3 rounded-full glass-panel hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-all cursor-pointer"
            aria-label="Scroll projects left"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollTrack('right')}
            className="p-3 rounded-full glass-panel hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white transition-all cursor-pointer"
            aria-label="Scroll projects right"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrolling Projects Track (Requirement 6) */}
      <div
        ref={trackRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="flex items-stretch space-x-6 overflow-x-auto pb-10 pt-4 px-2 no-scrollbar cursor-grab active:cursor-grabbing select-none scroll-smooth"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {projects.map((project) => {
          const isHovered = hoveredId === project.id;
          const isAnyHovered = hoveredId !== null;
          const tilt = cardTilt[project.id] || { x: 0, y: 0 };
          const spotlight = cardSpotlight[project.id] || { x: 0, y: 0 };

          return (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => {
                setHoveredId(null);
                setCardTilt((prev) => ({ ...prev, [project.id]: { x: 0, y: 0 } }));
              }}
              onMouseMove={(e) => handleCardMouseMove(project.id, e)}
              style={{
                transform: `
                  perspective(1000px)
                  rotateX(${isHovered ? tilt.x : 0}deg)
                  rotateY(${isHovered ? tilt.y : 0}deg)
                  scale(${isHovered ? 1.03 : isAnyHovered ? 0.94 : 0.96})
                `,
                transformOrigin: 'center center',
              }}
              className={`w-[320px] sm:w-[360px] md:w-[390px] h-[520px] flex-shrink-0 rounded-2xl glass-panel border flex flex-col justify-between overflow-hidden relative transition-all duration-300 ${
                isHovered
                  ? 'border-white/30 shadow-[0_24px_50px_rgba(0,0,0,0.8)] bg-[#0d111a]/95 z-30 opacity-100'
                  : isAnyHovered
                  ? 'border-white/5 bg-[#090b10]/70 z-10 opacity-60'
                  : 'border-white/10 bg-[#090b10]/80 z-10 opacity-85'
              }`}
            >
              {/* Radial Cursor Spotlight on Hover */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 1 : 0,
                  background: `radial-gradient(380px circle at ${spotlight.x}px ${spotlight.y}px, rgba(148, 163, 184, 0.20), transparent 75%)`,
                }}
              />

              {/* Card Header */}
              <div className={`p-6 bg-gradient-to-br ${project.gradient} border-b border-white/10 relative z-10 space-y-3`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-xl bg-black/40 border border-white/10">
                      {project.icon}
                    </div>
                    <span className="text-[11px] font-mono font-medium text-slate-300 uppercase tracking-wider">
                      {project.categoryTag}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-1.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-[10px] font-mono flex items-center space-x-1 transition-colors"
                        title="Open Live App"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white border border-white/10 transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="space-y-0.5">
                  <h3 className="text-lg font-bold font-display text-white tracking-wide">
                    {project.title}
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-mono">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between relative z-10">
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {project.metrics.map((metric, mIdx) => (
                    <span
                      key={mIdx}
                      className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-slate-300"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Architecture Bullets */}
                <ul className="space-y-1 text-[11px] text-neutral-400 font-light list-disc list-inside">
                  {project.features.slice(0, 3).map((feat, fIdx) => (
                    <li key={fIdx} className="leading-tight">{feat}</li>
                  ))}
                </ul>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1 pt-3 border-t border-white/5">
                  {project.tags.slice(0, 6).map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/5 text-[9px] font-mono text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Explorations Grid */}
      <div className="mt-14 space-y-4">
        <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
          <Github className="w-4 h-4 text-white" />
          <span>Additional Repositories &amp; Open Source</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {additionalProjects.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl glass-panel border border-white/10 hover:border-slate-400/30 flex flex-col justify-between space-y-2 transition-all duration-200"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-white font-mono truncate">
                    {item.name}
                  </h4>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
                <p className="text-[11px] text-neutral-400 font-light leading-snug">
                  {item.desc}
                </p>
              </div>

              <div className="text-[10px] font-mono text-slate-400">
                github.com/kiranreddy58
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
