import { ArrowUpRight } from 'lucide-react';
import { InteractiveCard } from '../ui/InteractiveCard';

export function ProjectsSection() {
  const projects = [
    {
      num: '01',
      title: 'StudyBrain AI',
      subtitle: 'RAG-POWERED AI STUDY ASSISTANT',
      desc: 'Full-stack AI study assistant using RAG architecture with PDF parsing, OCR, chunking, 3 embedding backends (Sentence Transformers, Hugging Face, Gemini), Groq LLM answers with source citations, and 3 study formats (quizzes, flashcards, summaries) with mastery tracking & analytics.',
      metrics: ['Live in Production', '3 Embedding Backends', '3 Study Formats'],
      tags: ['React 19', 'FastAPI', 'Python', 'Groq', 'FAISS', 'ChromaDB', 'Gemini'],
      github: 'https://github.com/kiranreddy58',
      live: 'https://studybrainai.me',
    },
    {
      num: '02',
      title: 'RecoveryPilot AI',
      subtitle: 'AUTONOMOUS AI REVENUE RECOVERY PLATFORM',
      desc: 'Groq-powered payment recovery engine with a deterministic Policy Guardian (max 2 retries, 24-hour spacing, 10% discount cap), Razorpay APIs + HMAC-SHA256 webhook verification, SHA-256 hash-chained audit log, live SSE updates, 30+ REST endpoints, and 59 automated tests.',
      metrics: ['30+ REST APIs', '59 Tests', 'Policy Guardian'],
      tags: ['FastAPI', 'React', 'Groq', 'SQLAlchemy', 'PostgreSQL', 'Server-Sent Events'],
      github: 'https://github.com/kiranreddy58/RecoveryPilot-AI',
      live: 'https://recovery-pilot-ai.vercel.app/',
    },
    {
      num: '03',
      title: 'Predictive Maintenance AI',
      subtitle: 'INDUSTRIAL EQUIPMENT FAILURE PREDICTION SYSTEM',
      desc: 'Failure prediction system trained on the AI4I 2020 dataset (10,000 records, 3.4% failure rate) using XGBoost, SMOTE, cost-optimized thresholds, SHAP explainability, a Random Forest failure-mode classifier, and a React what-if dashboard.',
      metrics: ['98.05% Accuracy', '0.97 ROC-AUC', '80.88% Recall'],
      tags: ['Python', 'XGBoost', 'Random Forest', 'Scikit-learn', 'SMOTE', 'SHAP', 'FastAPI', 'Recharts'],
      github: 'https://github.com/kiranreddy58/Predictive_Maintenance_AI_For_Industrial_System',
    },
    {
      num: '04',
      title: 'AI Music Remix & Mood Generator',
      subtitle: 'MOOD-BASED AI MUSIC TRANSFORMATION',
      desc: 'Full-stack AI music application transforming uploaded tracks with mood-based remixing, adjustable tempo, pitch, and audio filters via an asynchronous 5-state job-processing pipeline, polling worker, and MongoDB GridFS storage.',
      metrics: ['5-State Pipeline', 'Librosa + FFmpeg', 'MongoDB GridFS'],
      tags: ['React', 'Node.js', 'Express.js', 'FastAPI', 'Librosa', 'FFmpeg'],
      github: 'https://github.com/kiranreddy58',
    },
  ];

  const certifications = [
    {
      num: '01',
      title: 'IBM Artificial Intelligence Fundamentals',
      platform: 'IBM SkillsBuild',
      image: '/certifications/ibm-ai-fundamentals.svg',
      url: 'https://www.credly.com/badges/185267a9-ff87-4893-9fcb-e69ad735b74a/public_url',
    },
    {
      num: '02',
      title: 'Google Cloud — Automate Data Capture at Scale with Document AI',
      platform: 'Google Cloud Skills Badges',
      image: '/certifications/gcp-document-ai.svg',
      url: 'https://www.credly.com/badges/52e8a604-02ad-46ba-89a4-358f7d74ea21/public_url',
    },
    {
      num: '03',
      title: 'Google Cloud — Prepare Data for ML APIs',
      platform: 'Google Cloud Skills Badges',
      image: '/certifications/gcp-ml-apis.svg',
      url: 'https://www.credly.com/badges/74f762a3-0c8c-4d5b-86d7-8c04a44bfbcf/public_url',
    },
  ];

  return (
    <section
      id="projects"
      className="relative min-h-screen flex flex-col justify-center px-6 py-20 sm:py-28 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-2 mb-14 border-b border-[#EAE5DC] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#78716C]">
            CURATED PRODUCTION WORK
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
            <span className="font-serif-luxury text-[#1C1917]">SELECTED </span>
            <span className="font-serif-luxury text-[#C86D51]">PROJECTS</span>
          </h2>
        </div>
        <a
          href="https://github.com/kiranreddy58"
          target="_blank"
          rel="noreferrer"
          className="text-xs font-mono tracking-wider uppercase text-[#C86D51] hover:text-[#B85D42] flex items-center space-x-1.5 font-semibold transition-colors"
        >
          <span>VIEW ALL ON GITHUB</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Flagship Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <InteractiveCard
            key={idx}
            floatDelay={idx * 0.8}
            floatIntensity={4}
            className="p-7 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-mono font-bold text-[#C86D51]">
                  {project.num}
                </span>
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
                  {project.subtitle}
                </span>
                <h3 className="text-2xl font-bold font-serif-luxury text-[#1C1917] tracking-tight mt-1">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm text-[#57534E] font-light leading-relaxed">
                {project.desc}
              </p>

              {/* Metric Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.metrics.map((metric, mIdx) => (
                  <span
                    key={mIdx}
                    className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wide bg-[#F2ECE2]/70 border border-[#EAE5DC] text-[#C86D51] font-semibold"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>

            {/* Tech Tags and Action */}
            <div className="pt-4 border-t border-[#EAE5DC]/80 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 4).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono text-[#78716C] mr-1.5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 shrink-0">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-[#57534E] hover:text-[#C86D51] transition-colors uppercase tracking-wider font-mono"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-[#1C1917] hover:text-[#C86D51] transition-colors uppercase tracking-wider font-mono"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C86D51]" />
                  </a>
                )}
              </div>
            </div>
          </InteractiveCard>
        ))}
      </div>

      {/* Certifications Subsection */}
      <div className="mt-14 space-y-5">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#78716C]">
          Verified Certifications
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <InteractiveCard
              key={idx}
              floatDelay={idx * 0.5}
              floatIntensity={3}
              className="p-5 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start space-x-3.5">
                <img
                  src={cert.image}
                  alt={`${cert.title} Badge`}
                  className="w-14 h-14 shrink-0 rounded-xl object-contain drop-shadow-sm"
                />
                <div>
                  <span className="text-[11px] font-mono text-[#C86D51] font-semibold uppercase tracking-wider block">
                    {cert.num} &bull; {cert.platform}
                  </span>
                  <h3 className="text-base font-bold font-serif-luxury text-[#1C1917] mt-1 leading-snug">
                    {cert.title}
                  </h3>
                </div>
              </div>

              <a
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#1C1917] hover:text-[#C86D51] transition-colors"
              >
                <span>Verify Certificate</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C86D51]" />
              </a>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
