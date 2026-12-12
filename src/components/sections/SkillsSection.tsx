import { InteractiveCard } from '../ui/InteractiveCard';

export function SkillsSection() {
  const domains = [
    {
      title: 'Artificial Intelligence & Machine Learning',
      skills: [
        'Machine Learning',
        'Deep Learning',
        'Generative AI',
        'Large Language Models (LLMs)',
        'RAG',
        'Predictive Analytics',
        'Scikit-learn',
        'XGBoost',
        'Random Forest',
        'SMOTE',
        'SHAP',
        'Embeddings',
        'OCR',
      ],
    },
    {
      title: 'Backend Development',
      skills: [
        'FastAPI',
        'Node.js',
        'Express.js',
        'REST APIs',
        'JWT Authentication',
        'Socket.IO',
        'Server-Sent Events (SSE)',
        'SQLAlchemy',
        'Alembic',
      ],
    },
    {
      title: 'Programming Languages',
      skills: ['Python', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      title: 'Frontend Development',
      skills: [
        'React.js',
        'Vite',
        'Tailwind CSS',
        'HTML',
        'CSS',
        'Recharts',
        'Responsive Web Development',
      ],
    },
    {
      title: 'Databases & Vector Stores',
      skills: ['MongoDB', 'SQLite', 'PostgreSQL', 'MongoDB GridFS', 'FAISS', 'ChromaDB'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'Docker', 'Vercel', 'Render', 'VS Code', 'FFmpeg', 'Librosa', 'Automated Testing'],
    },
  ];

  const coursework = [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
    'Software Engineering',
    'System Design',
  ];

  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col justify-center px-6 py-20 sm:py-28 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-2 mb-14 border-b border-[#EAE5DC] pb-6">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#78716C]">
          CORE STACK
        </div>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
          <span className="font-serif-luxury text-[#1C1917]">TECHNICAL </span>
          <span className="font-serif-luxury text-[#C86D51]">SKILLS</span>
        </h2>
      </div>

      {/* 6 Clean Skill Group Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {domains.map((domain, idx) => (
          <InteractiveCard
            key={idx}
            floatDelay={idx * 0.65}
            floatIntensity={4}
            className="p-6 sm:p-7 flex flex-col justify-between space-y-4"
          >
            <h3 className="text-lg font-bold font-serif-luxury text-[#1C1917] tracking-wide">
              {domain.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {domain.skills.map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono tracking-tight bg-[#FAF7F2]/80 border border-[#EAE5DC] text-[#1C1917] hover:border-[#C86D51] hover:text-[#C86D51] transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </InteractiveCard>
        ))}
      </div>

      {/* Relevant Coursework Strip */}
      <InteractiveCard floatDelay={0.4} floatIntensity={3} className="mt-6 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs font-mono uppercase tracking-wider font-semibold text-[#1C1917] shrink-0">
            Relevant Coursework
          </span>
          <div className="flex flex-wrap gap-2">
            {coursework.map((course, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full text-xs font-mono bg-[#F2ECE2]/70 border border-[#EAE5DC] text-[#57534E]"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </InteractiveCard>
    </section>
  );
}
