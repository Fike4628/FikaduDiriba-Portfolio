import useReveal from '../hooks/useReveal';

const TIMELINE = [
  {
    period: '2023 – Present',
    role: 'Software Engineering Student',
    company: 'Haramaya University',
    description:
      'Learning software engineering principles, working on personal projects and continuously improving skills.',
    type: 'education',
  },
  {
    period: '2023 – 2026',
    role: 'Web Developer (Personal Projects)',
    company: 'Self-employed',
    description:
      'Built multiple web applications including student management, health center system, lottery system and more.',
    type: 'work',
  },
  {
    period: '2025 – 2026',
    role: 'Intern / Junior Developer',
    company: 'Local Tech Company',
    description:
      'Worked on real-world projects, gained team collaboration and problem-solving skills.',
    type: 'work',
  },
];

export default function Experience() {
  const titleRef = useReveal(0.15);
  const listRef  = useReveal(0.1);
  const cvRef    = useReveal(0.15);

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div ref={titleRef} className="reveal mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="section-number">03 ——</span>
            <span className="section-number">Experience</span>
          </div>
          <h2 className="section-title">
            My Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-[#94a3b8] mt-2">Learning, building and growing every day.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          {/* ── Timeline ── */}
          <div ref={listRef} className="reveal lg:col-span-2">
            <div className="space-y-0">
              {TIMELINE.map(({ period, role, company, description, type }, i) => (
                <div key={i} className="relative pl-10 pb-10 group">
                  {/* Vertical line */}
                  {i < TIMELINE.length - 1 && (
                    <div className="timeline-line" />
                  )}
                  {/* Dot */}
                  <div className="timeline-dot transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_15px_#00d4ff]" />

                  <div className="glass-card rounded-xl p-5 ml-2 hover:border-[#00d4ff30] transition-all duration-300 hover:shadow-[0_0_20px_#00d4ff08]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[#00d4ff] text-xs border border-[#00d4ff30] px-3 py-1 rounded-full">
                        {period}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        type === 'education'
                          ? 'bg-[#7c3aed20] text-[#a78bfa] border border-[#7c3aed30]'
                          : 'bg-[#00d4ff10] text-[#00d4ff] border border-[#00d4ff20]'
                      }`}>
                        {type}
                      </span>
                    </div>
                    <h3 className="text-white font-semibold text-lg mb-1">{role}</h3>
                    <p className="text-[#00d4ff] text-sm font-medium mb-3">{company}</p>
                    <p className="text-[#94a3b8] text-sm leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── CV card ── */}
          <div ref={cvRef} className="reveal">
            <div className="gradient-border rounded-2xl sticky top-28">
              <div className="p-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#00d4ff15] border border-[#00d4ff25] flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#00d4ff]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">My CV</h3>
                    <p className="text-[#94a3b8] text-xs">Download resume</p>
                  </div>
                </div>

                <p className="text-[#94a3b8] text-sm leading-relaxed">
                  Download my complete resume with detailed experience, projects and skills.
                </p>

                <a
                  href="/CV.png"
                  download="Fikadu_Diriba_CV.png"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Download CV
                </a>

                {/* Quote */}
                <div className="pt-4 border-t border-[#00d4ff15]">
                  <p className="text-[#94a3b8] text-xs italic leading-relaxed">
                    "Growth happens when comfort ends."
                  </p>
                  <p className="text-[#00d4ff] text-xs mt-1 font-mono">— Fikadu Diriba</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
