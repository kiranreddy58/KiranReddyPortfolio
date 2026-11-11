import { InteractiveCard } from '../ui/InteractiveCard';
import { Brain, Cpu, Database, Layout, Terminal, Volume2 } from 'lucide-react';

export function SkillsSection() {
  const skillCategories = [
    {
      title: 'Generative AI & LLMs',
      icon: <Brain className="w-4 h-4 text-slate-300" />,
      description: 'Production RAG architectures, Agentic AI, multi-modal LLM inference, and vector embeddings.',
      skills: [
        'Large Language Models (LLMs)',
        'Retrieval-Augmented Generation (RAG)',
        'Agentic AI & AI Agents',
        'Groq API',
        'Google Gemini API',
        'OpenAI API',
        'FAISS Vector Search',
        'ChromaDB',
        'Sentence Transformers',
        'Hugging Face',
        'Prompt Engineering',
        'PyMuPDF & OCR',
      ],
    },
    {
      title: 'Machine Learning & Predictive AI',
      icon: <Cpu className="w-4 h-4 text-slate-300" />,
      description: 'End-to-end ML pipelines, feature engineering, imbalanced learning, and explainable models.',
      skills: [
        'Supervised & Unsupervised Learning',
        'Scikit-learn',
        'XGBoost',
        'Random Forest',
        'LightGBM',
        'SMOTE (Imbalanced-learn)',
        'Explainable AI (SHAP)',
        'Predictive Maintenance',
        'Precision-Recall Optimization',
        'Pandas & NumPy',
        'Matplotlib & Data Viz',
      ],
    },
    {
      title: 'Backend Systems & APIs',
      icon: <Terminal className="w-4 h-4 text-slate-300" />,
      description: 'High-throughput microservices, real-time webhooks, streaming events, and secure authentication.',
      skills: [
        'Python',
        'FastAPI',
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'SQLAlchemy ORM',
        'Server-Sent Events (SSE)',
        'Socket.IO (WebSockets)',
        'HMAC-SHA256 Signatures',
        'JWT Authentication',
        'Pytest Unit Testing',
      ],
    },
    {
      title: 'Frontend & Reactive UI',
      icon: <Layout className="w-4 h-4 text-slate-300" />,
      description: 'Modern component architectures, real-time analytics dashboards, and responsive 3D web interfaces.',
      skills: [
        'React 19 / React.js',
        'JavaScript (ES6+)',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Recharts Data Viz',
        'Material UI',
        'HTML5 & Modern CSS3',
        'Three.js WebGL Basics',
        'Responsive Mobile Design',
      ],
    },
    {
      title: 'Databases, Vector Stores & Cloud',
      icon: <Database className="w-4 h-4 text-slate-300" />,
      description: 'Relational, document, and high-dimensional vector databases with cloud deployments.',
      skills: [
        'PostgreSQL',
        'MongoDB Atlas',
        'pgvector',
        'SQLite',
        'MySQL',
        'Supabase',
        'Firebase',
        'Docker Containers',
        'AWS Fundamentals',
        'Google Cloud Platform',
        'Vercel & Render',
        'Git & GitHub CI/CD',
      ],
    },
    {
      title: 'Audio, Speech & Computer Vision',
      icon: <Volume2 className="w-4 h-4 text-slate-300" />,
      description: 'Real-time object detection, facial landmark tracking, and speech-to-text audio synthesis.',
      skills: [
        'OpenCV',
        'YOLOv8 Object Detection',
        'Mediapipe',
        'Dlib Face Tracking',
        'FFmpeg Audio Pipeline',
        'Librosa DSP',
        'OpenAI Whisper',
        'Meta MusicGen',
        'Replicate Inference',
      ],
    },
  ];

  const programmingLanguages = [
    { name: 'Python', level: 'Production / Primary' },
    { name: 'C / C++', level: 'Core DSA & Algorithms' },
    { name: 'JavaScript', level: 'Full-Stack & React' },
    { name: 'SQL', level: 'Relational Queries' },
  ];

  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-3 mb-12">
        <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
          Core Competencies &amp; Technical Capabilities
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
          AI &amp; Skills
        </h2>
      </div>

      {/* Programming Languages Strip */}
      <div className="mb-8">
        <InteractiveCard className="p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-200 font-semibold">
                Programming Foundations
              </span>
              <p className="text-xs text-neutral-400 font-light mt-0.5">
                Core languages utilized across machine learning algorithms, backend microservices, and client architectures.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {programmingLanguages.map((lang, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center space-x-2"
                >
                  <span className="text-xs font-bold font-mono text-white">{lang.name}</span>
                  <span className="text-[10px] text-neutral-400 border-l border-white/10 pl-2 font-mono">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </InteractiveCard>
      </div>

      {/* 6 Technical Domain Cards (All Movable) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => (
          <InteractiveCard key={idx} className="p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                  {category.icon}
                </div>
                <h3 className="text-base font-bold text-white tracking-wide font-display">
                  {category.title}
                </h3>
              </div>

              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                {category.description}
              </p>
            </div>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
              {category.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/10 text-[11px] text-neutral-300 font-mono hover:text-white transition-colors"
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
