import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { InteractiveCard } from '../ui/InteractiveCard';

export function ProjectsSection() {
  const projects = [
    {
      num: '01',
      title: 'StudyBrain AI',
      subtitle: 'Multi-Modal AI Learning Assistant',
      desc: 'Contextual RAG learning platform ingesting textbooks and notes to generate instant answers, summaries, and interactive flashcards with sub-second inference.',
      metrics: ['Live in Production', 'Groq LLMs', 'FAISS Search'],
      tags: ['React 19', 'FastAPI', 'Groq API', 'FAISS', 'MongoDB'],
      github: 'https://github.com/kiranreddy58/StudyBrain-AI',
      live: 'https://www.studybrainai.me',
    },
    {
      num: '02',
      title: 'Banking Fraud Detection',
      subtitle: 'Financial Risk & ML Diagnostic Pipeline',
      desc: 'Production-ready financial fraud detection platform resolving severe class imbalance with SMOTE, achieving 99.94% accuracy with explainable SHAP interpretability.',
      metrics: ['99.94% Accuracy', '0.9782 ROC-AUC', 'SHAP Explainability'],
      tags: ['Python', 'Scikit-learn', 'XGBoost', 'SMOTE', 'FastAPI'],
      github: 'https://github.com/kiranreddy58/bank-fraud-detection',
    },
    {
      num: '03',
      title: 'Predictive Maintenance AI',
      subtitle: 'Industrial Machine Failure Telemetry',
      desc: 'Intelligent industrial monitoring platform trained on the AI4I dataset to predict machinery failures and diagnose multi-class failure modes before equipment downtime.',
      metrics: ['98.05% Accuracy', '0.97 ROC-AUC', 'Multi-Class Diagnosis'],
      tags: ['Python', 'FastAPI', 'Random Forest', 'SHAP', 'Recharts'],
      github: 'https://github.com/kiranreddy58/Predictive_Maintenance_AI_For_Industrial_System',
    },
    {
      num: '04',
      title: 'RecoveryPilot AI',
      subtitle: 'Autonomous AI Revenue Recovery Control Tower',
      desc: 'Engineered for the Razorpay Buildathon to diagnose failed payments, enforce policy guardian rules, and deliver real-time streaming recovery telemetry via SSE.',
      metrics: ['Razorpay Buildathon', 'HMAC Webhooks', 'Real-time SSE'],
      tags: ['FastAPI', 'Python', 'React', 'Groq LLMs', 'Razorpay APIs'],
      github: 'https://github.com/kiranreddy58/RecoveryPilot-AI',
    },
  ];

  return (
    <section
      id="projects"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-2 mb-16 border-b border-[#EAE5DC] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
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

      {/* Flagship Projects Grid in Semi-transparent Frosted Glass */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <InteractiveCard
            key={idx}
            floatDelay={idx * 0.8}
            floatIntensity={4}
            className="p-8 flex flex-col justify-between space-y-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-mono font-bold text-[#C86D51]">
                  {project.num}
                </span>
                <div className="flex items-center space-x-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#78716C] hover:text-[#C86D51] transition-colors p-1"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#78716C] hover:text-[#C86D51] transition-colors p-1"
                      title="Open Live Application"
                    >
                      <ExternalLink className="w-4 h-4 text-[#C86D51]" />
                    </a>
                  )}
                </div>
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
            <div className="pt-4 border-t border-[#EAE5DC]/80 flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono text-[#78716C] mr-2"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#C86D51] transition-colors uppercase tracking-wider font-mono"
                >
                  <span>Launch</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C86D51]" />
                </a>
              ) : (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#C86D51] transition-colors uppercase tracking-wider font-mono"
                >
                  <span>Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C86D51]" />
                </a>
              )}
            </div>
          </InteractiveCard>
        ))}
      </div>
    </section>
  );
}
