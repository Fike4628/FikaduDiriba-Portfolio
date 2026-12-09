import { useEffect, useRef } from 'react';
import useTypingAnimation from '../hooks/useTypingAnimation';
import useReveal from '../hooks/useReveal';
import HeroBackground from './HeroBackground';

const ROLES = [
  'Full-Stack Developer',
  'React Developer',
  'Node.js Engineer',
  'UI/UX Enthusiast',
  'Software Engineering Student',
];

const SOCIALS = [
  { label: 'GitHub',   href: 'https://github.com/Fike4628/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/https://www.linkedin.com/in/fike4628' },
  { label: 'X',        href: 'https://x.com/fike4628' },
  { label: 'YouTube',  href: 'https://www.youtube.com/@Fiike4628' },
];

function SocialIcon({ label }) {
  if (label === 'GitHub') return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
  if (label === 'LinkedIn') return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
  if (label === 'X') return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

export default function Hero() {
  const role     = useTypingAnimation(ROLES, { typingSpeed: 70, deletingSpeed: 40, pauseMs: 2000 });
  const revealL  = useReveal(0.1);
  const revealR  = useReveal(0.1);
  const orbitRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!orbitRef.current) return;
      const x = (e.clientX / window.innerWidth  - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      orbitRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'instant' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0f1e]"
    >
      {/* ── Animated canvas background ── */}
      <HeroBackground />

      {/* Fine grid overlay */}
      <div className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: 0.025,
        }} />

      {/* Radial glow blobs on top of canvas */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none z-[1]"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)', filter: 'blur(50px)' }} />

      <div className="relative z-[2] max-w-7xl mx-auto px-6 w-full pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}
          <div ref={revealL} className="reveal space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-gradient-to-r from-[#00d4ff] to-transparent" />
              <span className="font-mono text-[#00d4ff] text-sm tracking-widest uppercase">Hello, I'm</span>
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black leading-tight">
              <span className="text-white">Fiqadu </span>
              <span className="gradient-text glow-text">Diriba</span>
            </h1>

            <p className="text-[#94a3b8] text-lg font-medium">
              Full-Stack Developer &nbsp;|&nbsp; Software Engineering Student
            </p>

            <div className="flex items-center gap-2 text-xl font-semibold">
              <span className="text-[#94a3b8]">I'm a</span>
              <span className="text-[#00d4ff]">{role}</span>
              <span className="typing-cursor" />
            </div>

            <p className="text-[#94a3b8] text-base leading-relaxed max-w-lg">
              I build modern, responsive and scalable web applications that solve real-world problems.
              Passionate about clean code, great user experiences and continuous learning.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#projects" onClick={e => scrollTo(e, '#projects')} className="btn-primary flex items-center gap-2">
                View My Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <a href="#contact" onClick={e => scrollTo(e, '#contact')} className="btn-secondary flex items-center gap-2">
                Contact Me
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
              </a>
            </div>

            <div className="flex items-center gap-5 pt-2">
              {SOCIALS.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label} className="social-icon">
                  <SocialIcon label={label} />
                </a>
              ))}
            </div>
          </div>

          {/* Right – orbit + portrait */}
          <div ref={revealR} className="reveal flex justify-center lg:justify-end">
            <div ref={orbitRef} className="relative w-72 h-72 md:w-80 md:h-80 xl:w-96 xl:h-96 transition-transform duration-75 ease-out">
              <div className="orbit-ring absolute inset-[-30px]" style={{ animationDuration: '14s' }} />
              <div className="orbit-ring absolute inset-[-60px]" style={{ animationDuration: '20s', animationDirection: 'reverse', opacity: 0.5 }} />
              <div className="orbit-ring absolute inset-[-90px]" style={{ animationDuration: '28s', opacity: 0.25 }} />

              <div className="float-badge absolute -top-4 -right-4 z-20 glass-card px-3 py-1.5 rounded-full text-xs font-mono text-[#00d4ff] border border-[#00d4ff30]">
                &lt;/&gt; React
              </div>
              <div className="float-badge absolute -bottom-4 -left-4 z-20 glass-card px-3 py-1.5 rounded-full text-xs font-mono text-[#1a6bff] border border-[#1a6bff30]"
                style={{ animationDelay: '1.2s' }}>
                Node.js
              </div>
              <div className="float-badge absolute top-1/2 -right-10 z-20 glass-card px-3 py-1.5 rounded-full text-xs font-mono text-[#7c3aed] border border-[#7c3aed30]"
                style={{ animationDelay: '0.6s' }}>
                MySQL
              </div>

              {/* Portrait — circle shape with glowing border */}
              <div className="w-full h-full rounded-full relative z-10 overflow-hidden"
                style={{
                  background: 'transparent',
                  boxShadow: '0 0 0 3px rgba(0,212,255,0.45), 0 0 30px rgba(0,212,255,0.2), 0 0 60px rgba(0,212,255,0.1)',
                  animation: 'ringPulse 3s ease-in-out infinite',
                }}>

                {/* The photo clipped to circle */}
                <img
                  src="/hero.png"
                  alt="Fikadu Diriba"
                  className="w-full h-full object-cover object-top"
                  style={{
                    mixBlendMode: 'luminosity',
                    filter: 'contrast(1.08) brightness(0.82)',
                    WebkitMaskImage: 'radial-gradient(circle 48% at 50% 45%, black 60%, transparent 100%)',
                    maskImage: 'radial-gradient(circle 48% at 50% 45%, black 60%, transparent 100%)',
                  }}
                />

                {/* Circular dark overlay to kill the grey background */}
                <div className="absolute inset-0 pointer-events-none rounded-full"
                  style={{
                    background: 'radial-gradient(circle at 50% 48%, transparent 48%, #0a0f1e 68%, #0a0f1e 100%)',
                  }} />

                {/* Bottom fade */}
                <div className="absolute inset-0 pointer-events-none rounded-full"
                  style={{
                    background: 'linear-gradient(to top, #0a0f1e 0%, #0a0f1e10 28%, transparent 50%)',
                  }} />

                {/* Cyan glow accent */}
                <div className="absolute inset-0 pointer-events-none rounded-full"
                  style={{
                    background: 'radial-gradient(ellipse 60% 60% at 50% 30%, rgba(0,212,255,0.07) 0%, transparent 70%)',
                  }} />
              </div>

              <div className="absolute top-6 left-6 w-2 h-2 rounded-full bg-[#00d4ff] animate-glow-pulse z-20" />
            </div>
          </div>
        </div>

        {/* Divider strip */}
        <div className="mt-16 flex items-center gap-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00d4ff20] to-transparent" />
          <div className="flex gap-8 text-[#94a3b8] text-sm">
            {[{ label: 'Build', icon: '🔨' }, { label: 'Create', icon: '✨' }, { label: 'Improve', icon: '📈' }].map(({ label, icon }) => (
              <span key={label} className="flex items-center gap-1.5 hover:text-[#00d4ff] transition-colors duration-300">
                <span>{icon}</span>{label}
              </span>
            ))}
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00d4ff20] to-transparent" />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[#94a3b8] text-xs font-mono tracking-widest">SCROLL</span>
          <svg className="w-4 h-4 text-[#00d4ff]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
