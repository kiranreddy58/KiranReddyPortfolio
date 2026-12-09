import { InteractiveCard } from '../ui/InteractiveCard';
import { Brain, Cpu, Database, Layout } from 'lucide-react';

export function SkillsSection() {
  const domains = [
    {
      title: 'Generative AI & LLMs',
      desc: 'Building multi-modal RAG systems, agentic workflows, and real-time LLM inference pipelines.',
      icon: <Brain className="w-5 h-5 text-white" />,
      skills: ['RAG Architectures', 'Agentic AI', 'Groq & Gemini APIs', 'FAISS Vector Search', 'Prompt Engineering', 'ChromaDB'],
      proficiency: 95,
    },
    {
      title: 'Machine Learning & Predictive Systems',
      desc: 'Developing end-to-end ML models with strict feature engineering, imbalanced learning, and explainability.',
      icon: <Cpu className="w-5 h-5 text-white" />,
      skills: ['Scikit-learn', 'XGBoost & LightGBM', 'SMOTE Imbalanced-learn', 'SHAP Interpretability', 'Predictive Maintenance', 'Model Optimization'],
      proficiency: 92,
    },
    {
      title: 'Backend Systems & APIs',
      desc: 'Architecting high-throughput microservices, real-time webhooks, streaming telemetry, and secure auth.',
      icon: <Database className="w-5 h-5 text-white" />,
      skills: ['Python & FastAPI', 'Node.js & Express', 'Server-Sent Events (SSE)', 'WebSockets', 'PostgreSQL & MongoDB', 'Docker Containers'],
      proficiency: 88,
    },
    {
      title: 'Modern Frontend & 3D Web',
      desc: 'Creating fluid, responsive, luxury digital interfaces with high-performance WebGL and reactive state.',
      icon: <Layout className="w-5 h-5 text-white" />,
      skills: ['React 19 & Next.js', 'TypeScript', 'Three.js / WebGL', 'Tailwind CSS', 'Framer Motion', 'Interactive Data Viz'],
      proficiency: 85,
    },
  ];

  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-2 mb-16 border-b border-[#EAE5DC] pb-6">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#78716C]">
          CAPABILITIES &amp; PROFICIENCY
        </div>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
          <span className="font-serif-luxury text-[#1C1917]">SKILLS &amp; </span>
          <span className="font-serif-luxury text-[#C86D51]">EXPERTISE</span>
        </h2>
      </div>

      {/* 4 Focused Domain Cards in Semi-transparent Frosted Glass */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {domains.map((domain, idx) => (
          <InteractiveCard
            key={idx}
            floatDelay={idx * 0.75}
            floatIntensity={4}
            className="p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-full bg-[#C86D51] flex items-center justify-center shadow-md">
                  {domain.icon}
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-24 sm:w-32 h-1.5 rounded-full bg-[#EAE5DC] overflow-hidden">
                    <div
                      className="h-full bg-[#C86D51] rounded-full"
                      style={{ width: `${domain.proficiency}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#C86D51]">
                    {domain.proficiency}%
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold font-serif-luxury text-[#1C1917] tracking-wide">
                  {domain.title}
                </h3>
                <p className="text-sm text-[#57534E] font-light leading-relaxed mt-1">
                  {domain.desc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {domain.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono tracking-tight bg-[#FAF7F2]/60 border border-[#EAE5DC]/80 text-[#1C1917] hover:border-[#C86D51] hover:text-[#C86D51] transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </InteractiveCard>
        ))}
      </div>
    </section>
  );
}
