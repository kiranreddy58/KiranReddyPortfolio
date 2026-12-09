import { InteractiveCard } from '../ui/InteractiveCard';

export function AboutSection() {
  const experiences = [
    {
      period: 'May 2026 – Jul 2026',
      role: 'AI & Machine Learning Intern',
      org: 'Q2D × IBM ICE',
      description: 'Engineered practical machine learning models, model evaluations, and enterprise AI workflows under IBM Innovation Centre for Education.',
      tag: 'Machine Learning',
    },
    {
      period: 'Sep 2025 – Oct 2025',
      role: 'AI Cloud Intern',
      org: 'Edunet Foundation × IBM SkillsBuild',
      description: 'Collaborated on cloud-native AI backend architectures, automated testing pipelines, and model deployment deliverables.',
      tag: 'Cloud & AI',
    },
    {
      period: '2023 – 2027',
      role: 'B.Tech — CSE (Artificial Intelligence & ML)',
      org: 'ANITS Visakhapatnam',
      description: 'CGPA: 8.17 / 10. Focused on deep learning, RAG pipelines, system design, and algorithmic problem-solving.',
      tag: 'Education',
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center px-6 py-28 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-2 mb-16 border-b border-[#EAE5DC] pb-6">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#78716C]">
          BACKGROUND &amp; PHILOSOPHY
        </div>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
          <span className="font-serif-luxury text-[#1C1917]">ABOUT &amp; </span>
          <span className="font-serif-luxury text-[#C86D51]">EXPERIENCE</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Quote & Core Focus in Frosted Glass */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-7 rounded-2xl bg-[#F2ECE2]/35 backdrop-blur-sm border border-[#EAE5DC]/80 space-y-4">
            <span className="text-4xl sm:text-5xl font-serif text-[#C86D51] leading-none block">
              &ldquo;
            </span>
            <p className="text-lg sm:text-xl font-serif-luxury text-[#1C1917] leading-relaxed italic">
              I design and build intelligent systems that are not only performant, but resilient, scalable, and impactful.
            </p>
            <span className="text-xs font-mono uppercase tracking-wider text-[#78716C] block">
              &mdash; Karri Ganesh Ram Kiran Reddy
            </span>
          </div>

          <p className="text-sm text-[#57534E] font-light leading-relaxed">
            From multi-modal RAG systems operating on low-latency Groq inference to financial fraud models achieving 99.94% accuracy, my focus is on turning foundational research into reliable products.
          </p>

          <div className="pt-2 grid grid-cols-2 gap-3.5">
            <InteractiveCard floatDelay={0.4} floatIntensity={3} className="p-4">
              <div className="text-xs font-mono text-[#C86D51] uppercase tracking-wider font-semibold">Focus</div>
              <div className="text-base font-semibold text-[#1C1917] mt-1 font-serif-luxury">Generative AI</div>
              <p className="text-xs text-[#78716C] mt-1 font-light">RAG, Agentic AI &amp; Vector Search</p>
            </InteractiveCard>

            <InteractiveCard floatDelay={1.2} floatIntensity={4} className="p-4">
              <div className="text-xs font-mono text-[#C86D51] uppercase tracking-wider font-semibold">Discipline</div>
              <div className="text-base font-semibold text-[#1C1917] mt-1 font-serif-luxury">Predictive ML</div>
              <p className="text-xs text-[#78716C] mt-1 font-light">Imbalanced Data &amp; SHAP Telemetry</p>
            </InteractiveCard>
          </div>
        </div>

        {/* Right Column: Key Experience Cards */}
        <div className="lg:col-span-7 space-y-4">
          {experiences.map((item, idx) => (
            <InteractiveCard
              key={idx}
              floatDelay={idx * 0.9}
              floatIntensity={4}
              className="p-6 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div>
                  <span className="text-xs font-mono text-[#78716C] tracking-wider uppercase block">
                    {item.period} &bull; <strong className="text-[#C86D51] font-medium">{item.org}</strong>
                  </span>
                  <h3 className="text-lg font-bold text-[#1C1917] font-serif-luxury mt-0.5">
                    {item.role}
                  </h3>
                </div>
                <span className="self-start sm:self-center px-3 py-1 rounded-full text-[11px] font-mono tracking-wide bg-[#F2ECE2]/60 border border-[#EAE5DC] text-[#C86D51] font-semibold">
                  {item.tag}
                </span>
              </div>
              <p className="text-sm text-[#57534E] font-light leading-relaxed mt-2">
                {item.description}
              </p>
            </InteractiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
