import { InteractiveCard } from '../ui/InteractiveCard';
import { GraduationCap, Briefcase, Award, BookOpen, Building2, MapPin } from 'lucide-react';

export function AboutSection() {
  const experiences = [
    {
      period: 'May 2026 – July 2026',
      role: 'AI & Machine Learning Intern – PEARL Program',
      company: 'Q2D (Quantum Quotient Decode)',
      collaboration: 'In collaboration with IBM Innovation Centre for Education (IBM ICE)',
      location: 'Visakhapatnam, India',
      description:
        'Completed an intensive undergraduate-level internship focused on practical Artificial Intelligence, Machine Learning algorithms, and industry-oriented AI applications. Participated in structured technical learning and hands-on ML experimentation.',
      tags: ['Machine Learning', 'IBM ICE', 'Python', 'Algorithms', 'Model Evaluation'],
    },
    {
      period: 'Sep 2025 – Oct 2025',
      role: 'AI Cloud Intern',
      company: 'Edunet Foundation – IBM SkillsBuild',
      collaboration: 'Collaboration with IBM SkillsBuild & AICTE',
      location: 'Remote',
      description:
        'Collaborated with cross-functional teams to engineer cloud-based AI applications. Supported backend development, testing, and deployment. Maintained comprehensive technical documentation and deliverables for industry-oriented AI cloud solutions.',
      tags: ['Cloud Computing', 'IBM SkillsBuild', 'Backend AI', 'DevOps', 'Deployment'],
    },
    {
      period: 'Apr 2025 – May 2025',
      role: 'Frontend Developer Intern',
      company: 'Codetech IT Solutions Pvt. Ltd.',
      collaboration: 'Remote Technical Internship',
      location: 'Remote',
      description:
        'Engineered responsive, dynamic web applications with React.js, JavaScript, and modern CSS. Built interactive Quiz applications, real-time chat modules, a personal portfolio, and UI architectures for e-learning platforms with performance optimization.',
      tags: ['React.js', 'JavaScript', 'HTML5/CSS3', 'Real-time Chat', 'UI/UX'],
    },
  ];

  const education = [
    {
      degree: 'B.Tech – Computer Science and Engineering (AI & ML)',
      institution: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
      period: '2023 – 2027',
      score: '8.17 / 10 CGPA',
      location: 'Visakhapatnam, Andhra Pradesh',
      highlight: 'Specialization in Artificial Intelligence & Machine Learning',
    },
    {
      degree: 'Intermediate – MPC',
      institution: 'Sasi Junior College',
      period: '2021 – 2023',
      score: '94.7% (947/1000)',
      location: 'Tanuku, Andhra Pradesh',
      highlight: 'Mathematics, Physics, Chemistry',
    },
    {
      degree: 'Secondary School Certificate (10th)',
      institution: 'Montessori School',
      period: 'Completed 2021',
      score: '98.5%',
      location: 'Andhra Pradesh',
      highlight: 'Academic Excellence Distinction',
    },
  ];

  const coursework = [
    'Data Structures & Algorithms',
    'Machine Learning',
    'Artificial Intelligence',
    'Generative AI & LLMs',
    'Retrieval-Augmented Generation',
    'Deep Learning & CV',
    'Database Management (DBMS)',
    'Operating Systems',
    'Computer Networks',
    'System Design',
    'Object-Oriented Programming',
    'Software Engineering',
  ];

  const certifications = [
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      badge: 'Certified',
    },
    {
      title: 'Automate Data Capture at Scale with Document AI',
      issuer: 'Google Cloud Skill Badge',
      badge: 'Google Cloud',
    },
    {
      title: 'Prepare Data for ML APIs on Google Cloud',
      issuer: 'Google Cloud Skill Badge',
      badge: 'Google Cloud',
    },
    {
      title: 'Smart India Hackathon 2025 Finalist & Team Lead',
      issuer: 'Ministry of Education / SIH (SIH25002)',
      badge: 'National Finalist',
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center px-6 py-24 max-w-7xl mx-auto z-10"
    >
      {/* Section Header */}
      <div className="space-y-3 mb-12">
        <div className="text-xs font-mono uppercase tracking-widest text-slate-400">
          Background &amp; Track Record
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
          About &amp; Experience
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Narrative Summary & Education */}
        <div className="lg:col-span-6 space-y-6">
          {/* Executive Summary Card (Movable) */}
          <InteractiveCard className="p-7 space-y-4">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold block">
              Professional Summary
            </span>

            <p className="text-neutral-200 text-sm sm:text-base leading-relaxed font-light">
              I am <span className="text-white font-semibold">Karri Ganesh Ram Kiran Reddy</span>, an AI/ML-focused Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning at <span className="text-white font-medium">ANITS Visakhapatnam</span>.
            </p>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
              I am passionate about building intelligent applications, machine learning systems, Generative AI solutions, Retrieval-Augmented Generation (RAG) pipelines, and autonomous agentic AI applications. My engineering experience spans end-to-end AI products using Python, FastAPI, React, Scikit-learn, XGBoost, Groq LLMs, and modern vector databases.
            </p>

            <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
              Having engineered real-world systems for industrial predictive maintenance, financial fraud classification, multi-modal AI learning assistants, and smart safety monitoring, my career goal is to become an impactful <span className="text-white font-medium">AI/ML Engineer</span> building scalable, resilient, and intelligent software.
            </p>
          </InteractiveCard>

          {/* Education Cards */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
              <GraduationCap className="w-4 h-4 text-slate-400" />
              <span>Academic Education</span>
            </div>

            <div className="space-y-3">
              {education.map((edu, idx) => (
                <InteractiveCard key={idx} className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                    <h3 className="text-sm font-semibold text-white tracking-wide">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-mono font-bold text-slate-200 bg-white/10 px-2.5 py-0.5 rounded-full border border-white/15 w-fit">
                      {edu.score}
                    </span>
                  </div>

                  <div className="text-xs text-neutral-300 font-medium mb-1">
                    {edu.institution}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-neutral-500 font-mono">
                    <span>{edu.period}</span>
                    <span>&bull;</span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-2.5 h-2.5 text-neutral-400" />
                      <span>{edu.location}</span>
                    </span>
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>

          {/* Coursework Card */}
          <InteractiveCard className="p-5">
            <div className="flex items-center space-x-2 mb-3 text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Core Academic Coursework</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[11px] text-neutral-300 font-mono hover:text-white transition-colors"
                >
                  {course}
                </span>
              ))}
            </div>
          </InteractiveCard>
        </div>

        {/* Right Column: Industry Internships & Certifications */}
        <div className="lg:col-span-6 space-y-6">
          {/* Work Experience */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
              <Briefcase className="w-4 h-4 text-slate-400" />
              <span>Professional Internships</span>
            </div>

            <div className="space-y-3">
              {experiences.map((exp, idx) => (
                <InteractiveCard key={idx} className="p-5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-sm font-semibold text-white tracking-wide">
                      {exp.role}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-400 bg-white/5 px-2 py-0.5 rounded-full border border-white/10 w-fit">
                      {exp.period}
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <div className="text-xs font-medium text-slate-200 flex items-center space-x-1.5">
                      <Building2 className="w-3 h-3 text-slate-400" />
                      <span>{exp.company}</span>
                    </div>
                    {exp.collaboration && (
                      <div className="text-[11px] text-neutral-400 italic">
                        {exp.collaboration}
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed font-light">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>

          {/* Certifications & Badges */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
              <Award className="w-4 h-4 text-slate-400" />
              <span>Certifications &amp; Recognition</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert, idx) => (
                <InteractiveCard key={idx} className="p-4 flex flex-col justify-between space-y-2">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 w-fit block">
                      {cert.badge}
                    </span>
                    <h4 className="text-xs font-semibold text-white leading-snug">
                      {cert.title}
                    </h4>
                  </div>
                  <div className="text-[11px] text-neutral-400 font-mono">
                    {cert.issuer}
                  </div>
                </InteractiveCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
