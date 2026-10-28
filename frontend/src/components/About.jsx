import useReveal from '../hooks/useReveal';

const INFO_ITEMS = [
  { type: 'person',   label: 'Name',       value: 'Fiqadu Diriba' },
  { type: 'edu',      label: 'Education',  value: 'Software Engineering (Haramaya University)' },
  { type: 'location', label: 'Location',   value: 'Asela, Ethiopia' },
  { type: 'clock',    label: 'Interests',  value: 'Web Dev, UI/UX, System Design, Problem Solving' },
];

function InfoIcon({ type }) {
  if (type === 'person') return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
  if (type === 'edu') return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  );
  if (type === 'location') return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  );
}

const BADGES = [
  { icon: '🎓', label: 'Haramaya University' },
  { icon: '📍', label: 'Asela, Ethiopia' },
  { icon: '💻', label: 'Full-Stack Developer' },
];

export default function About() {
  const titleRef = useReveal(0.15);
  const leftRef  = useReveal(0.15);
  const rightRef = useReveal(0.15);

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">

        <div ref={titleRef} className="reveal mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="section-number">01 ——</span>
            <span className="section-number">About Me</span>
          </div>
          <h2 className="section-title">
            Turning Ideas Into{' '}
            <span className="gradient-text">Real Solutions</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left */}
          <div ref={leftRef} className="reveal space-y-6">
            <p className="text-[#94a3b8] text-base leading-relaxed">
              I'm <span className="text-white font-semibold">Fikadu Diriba</span>, a 3th year Software Engineering
              student at Haramaya University. I'm passionate about building modern web applications, learning
              new technologies, and solving real-world problems through code.
            </p>
            <p className="text-[#94a3b8] text-base leading-relaxed">
              My focus is on creating clean, performant and accessible full-stack products — from pixel-perfect
              frontends to robust backend APIs. Every project is an opportunity to grow.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {BADGES.map(({ icon, label }) => (
                <div key={label}
                  className="glass-card flex items-center gap-2 px-4 py-2 rounded-full text-sm hover:border-[#00d4ff50] transition-all duration-300 hover:shadow-[0_0_15px_#00d4ff15]">
                  <span>{icon}</span>
                  <span className="text-[#e2e8f0] font-medium">{label}</span>
                </div>
              ))}
            </div>

            <a href="https://my-story-website-one.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 mt-4">
              More About Me
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>

            <div className="flex items-center gap-3 pt-4">
              <div className="h-px w-8 bg-[#00d4ff]" />
              <span className="font-mono text-[#00d4ff] text-sm tracking-widest">Code • Create • Improve</span>
            </div>
          </div>

          {/* Right */}
          <div ref={rightRef} className="reveal space-y-5">

            {/* ── Neon-frame photo card (tilted cyan glow border) ── */}
            <div className="relative flex items-center justify-center mb-8" style={{ minHeight: '380px' }}>

              {/* Outer glow halo */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  transform: 'rotate(-4deg)',
                  background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(0,212,255,0.10) 0%, transparent 70%)',
                  filter: 'blur(24px)',
                }} />

              {/* The tilted neon frame */}
              <div
                className="relative overflow-hidden"
                style={{
                  transform: 'rotate(-4deg)',
                  borderRadius: '18px',
                  width: '100%',
                  maxWidth: '340px',
                  aspectRatio: '3/4',
                  boxShadow: `
                    0 0 0 2px rgba(0,212,255,0.9),
                    0 0 12px 2px rgba(0,212,255,0.8),
                    0 0 30px 6px rgba(0,212,255,0.5),
                    0 0 60px 12px rgba(0,212,255,0.25),
                    0 0 100px 20px rgba(0,212,255,0.10),
                    inset 0 0 20px rgba(0,212,255,0.08)
                  `,
                  animation: 'neonFramePulse 2.5s ease-in-out infinite',
                }}
              >
                {/* Dark background behind photo */}
                <div className="absolute inset-0 bg-[#050c18]" />

                {/* Photo */}
                <img
                  src="/AboutMe.png"
                  alt="Fikadu Diriba"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  style={{ filter: 'brightness(0.92) contrast(1.05)' }}
                />

                {/* Top-edge inner glow line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent 10%, rgba(0,212,255,0.9) 50%, transparent 90%)' }} />
                {/* Bottom-edge inner glow line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent 10%, rgba(0,212,255,0.9) 50%, transparent 90%)' }} />
                {/* Left-edge inner glow line */}
                <div className="absolute top-0 bottom-0 left-0 w-[2px] pointer-events-none"
                  style={{ background: 'linear-gradient(180deg, transparent 10%, rgba(0,212,255,0.9) 50%, transparent 90%)' }} />
                {/* Right-edge inner glow line */}
                <div className="absolute top-0 bottom-0 right-0 w-[2px] pointer-events-none"
                  style={{ background: 'linear-gradient(180deg, transparent 10%, rgba(0,212,255,0.9) 50%, transparent 90%)' }} />

                {/* Corner sparks */}
                {[
                  'top-0 left-0',
                  'top-0 right-0',
                  'bottom-0 left-0',
                  'bottom-0 right-0',
                ].map((pos, i) => (
                  <div key={i} className={`absolute ${pos} w-5 h-5 pointer-events-none`}
                    style={{
                      background: 'radial-gradient(circle, rgba(0,212,255,1) 0%, transparent 70%)',
                      animation: `cornerSpark 2.5s ease-in-out infinite`,
                      animationDelay: `${i * 0.3}s`,
                    }} />
                ))}

                {/* Subtle scan-line overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-20"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,212,255,0.04) 3px, rgba(0,212,255,0.04) 4px)',
                  }} />
              </div>

              {/* Floating label */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-card px-4 py-1.5 rounded-full border border-[#00d4ff30] whitespace-nowrap"
                style={{ transform: 'translateX(-50%) rotate(-4deg)' }}>
                <span className="font-mono text-[#00d4ff] text-xs tracking-widest">Fikadu Diriba</span>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              {INFO_ITEMS.map(({ type, label, value }) => (
                <div key={label} className="flex items-start gap-4 group">
                  <div className="w-9 h-9 rounded-lg bg-[#00d4ff15] border border-[#00d4ff25] flex items-center justify-center text-[#00d4ff] flex-shrink-0 group-hover:bg-[#00d4ff25] transition-colors duration-300">
                    <InfoIcon type={type} />
                  </div>
                  <div>
                    <p className="text-[#94a3b8] text-xs mb-0.5">{label}</p>
                    <p className="text-[#e2e8f0] text-sm font-medium">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
