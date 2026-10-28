import useReveal from '../hooks/useReveal';

const TECH_STACK = [
  { name: 'React',       color: '#61DAFB' },
  { name: 'Node.js',     color: '#68A063' },
  { name: 'Express',     color: '#ffffff' },
  { name: 'MySQL',       color: '#4479A1' },
  { name: 'JavaScript',  color: '#F7DF1E' },
  { name: 'Tailwind CSS',color: '#38BDF8' },
  { name: 'Git',         color: '#F05032' },
  { name: 'Python',      color: '#3776AB' },
  { name: 'Docker',      color: '#2496ED' },
  { name: 'Linux',       color: '#FCC624' },
];

export default function CV() {
  const titleRef = useReveal(0.1);
  const bodyRef  = useReveal(0.1);

  return (
    <section id="cv" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 pointer-events-none -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.06) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div ref={titleRef} className="reveal mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="section-number">05 ——</span>
            <span className="section-number">CV</span>
          </div>
          <h2 className="section-title">
            Download My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-[#94a3b8] mt-2">
            Get a detailed overview of my skills, experience and projects.
          </p>
        </div>

        <div ref={bodyRef} className="reveal grid md:grid-cols-2 gap-10 items-start">

          {/* ── CV image preview + download ── */}
          <div className="space-y-4">
            {/* Actual CV image */}
            <div className="gradient-border rounded-2xl overflow-hidden group">
              <div className="relative overflow-hidden">
                <img
                  src="/CV.png"
                  alt="Fikadu Diriba CV"
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0a0f1e]/0 group-hover:bg-[#0a0f1e]/30 transition-all duration-300 flex items-center justify-center">
                  <a
                    href="/CV.png"
                    download="Fikadu_Diriba_CV.png"
                    className="opacity-0 group-hover:opacity-100 transition-all duration-300 btn-primary flex items-center gap-2 text-sm px-6 py-3"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Download CV
                  </a>
                </div>
              </div>
            </div>

            {/* Download button below image */}
            <a
              href="/CV.png"
              download="Fikadu_Diriba_CV.png"
              className="btn-primary w-full flex items-center justify-center gap-2 py-3.5"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download CV
            </a>
          </div>

          {/* ── What's inside ── */}
          <div className="space-y-5">
            <h3 className="text-white font-semibold text-lg">What's Inside My CV</h3>
            {[
              { emoji: '💼', title: 'Work Experience', desc: 'Internships, freelance and personal project history with detailed descriptions.' },
              { emoji: '🎓', title: 'Education', desc: 'Software Engineering degree at Haramaya University with relevant coursework.' },
              { emoji: '🛠️', title: 'Technical Skills', desc: 'Full list of technologies, frameworks and tools I work with daily.' },
              { emoji: '🚀', title: 'Projects', desc: 'Detailed writeups of my key projects with tech stacks and outcomes.' },
              { emoji: '🏆', title: 'Achievements', desc: 'Certifications, awards and notable accomplishments.' },
            ].map(({ emoji, title, desc }) => (
              <div key={title}
                className="glass-card rounded-xl p-4 flex items-start gap-4 hover:border-[#00d4ff30] transition-all duration-300 group">
                <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{emoji}</span>
                <div>
                  <p className="text-white font-medium text-sm">{title}</p>
                  <p className="text-[#94a3b8] text-xs mt-0.5 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
