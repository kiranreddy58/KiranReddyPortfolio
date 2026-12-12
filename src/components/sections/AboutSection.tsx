import { InteractiveCard } from '../ui/InteractiveCard';

export function AboutSection() {
  const experiences = [
    {
      period: 'May 2026 – July 2026',
      role: 'AI & ML Intern',
      org: 'Q2D (Quantum Quotient Decode) × IBM ICE',
      description:
        'PEARL Program in collaboration with IBM Innovation Centre for Education (IBM ICE). Developed practical machine learning skills through a 3-month undergraduate AI/ML internship delivered in collaboration with IBM ICE.',
      tag: 'Machine Learning',
    },
    {
      period: 'September 2025 – October 2025',
      role: 'AI Cloud Intern',
      org: 'Edunet Foundation',
      description:
        'Developed AI Music Remix, a full-stack AI-powered music application using React, Node.js, Express.js, FastAPI, Librosa, and FFmpeg with mood-based music transformation (tempo, pitch, audio filters) and asynchronous job processing using MongoDB GridFS.',
      tag: 'Cloud & AI',
    },
  ];

  const education = [
    {
      period: '2023 – 2027 (Expected)',
      degree: 'B.Tech – CSE (Artificial Intelligence & Machine Learning)',
      school: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
      location: 'Visakhapatnam, Andhra Pradesh, India',
      score: 'CGPA: 8.17 / 10',
    },
    {
      period: '2021 – 2023',
      degree: 'Intermediate – Mathematics, Physics & Chemistry (MPC)',
      school: 'Sasi Junior College, Tanuku',
      location: 'Tanuku, Andhra Pradesh, India',
      score: 'Marks: 947 / 1000',
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center px-6 py-20 sm:py-28 max-w-7xl mx-auto z-10"
    >
      {/* Header */}
      <div className="space-y-2 mb-14 border-b border-[#EAE5DC] pb-6">
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#78716C]">
          BUILDING INTELLIGENT SYSTEMS THAT SOLVE REAL PROBLEMS
        </div>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
          <span className="font-serif-luxury text-[#1C1917]">ABOUT &amp; </span>
          <span className="font-serif-luxury text-[#C86D51]">EXPERIENCE</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Summary & Education */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-7 rounded-2xl bg-[#F2ECE2]/85 backdrop-blur-md border border-[#EAE5DC]/90 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C86D51] font-semibold block">
              Summary
            </span>
            <p className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
              Computer Science (AI &amp; ML) student graduating in 2027 who builds end-to-end software: full-stack web applications, backend APIs, machine learning models, and LLM-powered products.
            </p>
            <p className="text-sm text-[#57534E] font-light leading-relaxed">
              Developed and deployed StudyBrain AI, completed two AI/ML &amp; Cloud internships, and led a team to the top 10 among 200+ teams at Smart India Hackathon 2025.
            </p>
          </div>

          {/* Education Cards */}
          <div className="space-y-3 pt-1">
            <div className="text-xs font-mono uppercase tracking-wider text-[#78716C]">
              Education
            </div>
            {education.map((edu, idx) => (
              <InteractiveCard key={idx} floatDelay={idx * 0.6} floatIntensity={3} className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block">
                      {edu.period}
                    </span>
                    <h3 className="text-sm font-bold text-[#1C1917] font-serif-luxury mt-0.5">
                      {edu.school}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-0.5">{edu.degree}</p>
                    <p className="text-[11px] text-[#78716C] mt-0.5">{edu.location}</p>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#F2ECE2]/80 border border-[#EAE5DC] text-[#C86D51] font-semibold">
                    {edu.score}
                  </span>
                </div>
              </InteractiveCard>
            ))}
          </div>
        </div>

        {/* Right Column: Experience & Smart India Hackathon 2025 Achievement */}
        <div className="lg:col-span-7 space-y-4">
          {experiences.map((item, idx) => (
            <InteractiveCard
              key={idx}
              floatDelay={idx * 0.8}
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

          {/* Achievement Highlight: Smart India Hackathon 2025 */}
          <InteractiveCard floatDelay={1.6} floatIntensity={4} className="p-6 transition-all">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <span className="text-xs font-mono text-[#78716C] tracking-wider uppercase block">
                  Team Lead &bull; <strong className="text-[#C86D51] font-medium">Top 10 among 200+ teams</strong>
                </span>
                <h3 className="text-lg font-bold text-[#1C1917] font-serif-luxury mt-0.5">
                  Smart India Hackathon 2025 — Tourist Safety Monitoring System
                </h3>
              </div>
              <span className="self-start sm:self-center px-3 py-1 rounded-full text-[11px] font-mono tracking-wide bg-[#F2ECE2]/60 border border-[#EAE5DC] text-[#C86D51] font-semibold">
                Achievement
              </span>
            </div>
            <p className="text-sm text-[#57534E] font-light leading-relaxed mt-2">
              Led a team in the SIH 2025 internal college round, building a real-time Tourist Safety Monitoring and Incident Response platform with SOS alerts, geofencing, anomaly detection (12-hour inactivity &amp; 5 km deviation), 30+ REST API routes, and an authority dashboard secured with JWT and bcrypt.
            </p>
          </InteractiveCard>
        </div>
      </div>
    </section>
  );
}
