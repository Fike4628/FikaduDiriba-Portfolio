import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'CV',         href: '#cv' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [active,    setActive]    = useState('#home');
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [isDark,    setIsDark]    = useState(true);

  // ── Apply theme to <html> ──────────────────────────────
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.removeAttribute('data-theme');
      root.style.setProperty('--bg-primary',   '#0a0f1e');
      root.style.setProperty('--bg-secondary',  '#0d1b2a');
      root.style.setProperty('--text-primary',  '#e2e8f0');
      root.style.setProperty('--text-secondary','#94a3b8');
      root.style.setProperty('--card-bg',       '#0e1a2b');
      document.body.style.background = '#0a0f1e';
      document.body.style.color      = '#e2e8f0';
    } else {
      root.setAttribute('data-theme', 'light');
      root.style.setProperty('--bg-primary',   '#f0f4f8');
      root.style.setProperty('--bg-secondary',  '#e2e8f0');
      root.style.setProperty('--text-primary',  '#0f172a');
      root.style.setProperty('--text-secondary','#475569');
      root.style.setProperty('--card-bg',       '#ffffff');
      document.body.style.background = '#f0f4f8';
      document.body.style.color      = '#0f172a';
    }
  }, [isDark]);

  // ── Shrink nav on scroll ───────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Highlight active section ───────────────────────────
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive('#' + e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'instant', block: 'start' });
  };

  const toggleTheme = () => setIsDark(d => !d);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? isDark
            ? 'py-3 bg-[#0a0f1e]/90 backdrop-blur-xl border-b border-[#00d4ff15] shadow-lg shadow-[#00d4ff08]'
            : 'py-3 bg-white/90 backdrop-blur-xl border-b border-[#00d4ff30] shadow-lg'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" onClick={e => scrollTo(e, '#home')} className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#1a6bff] flex items-center justify-center text-[#0a0f1e] font-black text-sm transition-all duration-300 group-hover:shadow-[0_0_20px_#00d4ff80] group-hover:scale-110">
            FD
          </div>
          <span className={`font-bold text-lg ${isDark ? 'text-white' : 'text-[#0f172a]'}`}>
            Fiqadu <span className="text-[#00d4ff]">Diriba</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={e => scrollTo(e, href)}
              className={`nav-link ${active === href ? 'active' : ''} ${!isDark ? 'text-[#475569]' : ''}`}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-3">

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300
              ${isDark
                ? 'border-[#00d4ff30] text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff60]'
                : 'border-[#00d4ff60] text-[#00d4ff] bg-[#00d4ff10]'
              }`}
            aria-label="Toggle theme"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              /* Moon → clicking switches to light */
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>
              </svg>
            ) : (
              /* Sun → clicking switches to dark */
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            )}
          </button>

          {/* Download CV */}
          <a
            href="/CV.png"
            download="Fikadu_Diriba_CV.png"
            className="hidden md:flex items-center gap-2 btn-primary text-xs px-4 py-2"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download CV
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(o => !o)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            aria-label="Menu"
          >
            <span className={`block w-5 h-0.5 bg-[#00d4ff] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-[#00d4ff] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-[#00d4ff] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className={`md:hidden mobile-menu backdrop-blur-xl border-t border-[#00d4ff15] px-6 py-4 flex flex-col gap-4 ${isDark ? 'bg-[#0a0f1e]/95' : 'bg-white/95'}`}>
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={e => scrollTo(e, href)}
              className={`nav-link text-base py-1 ${active === href ? 'active' : ''}`}
            >
              {label}
            </a>
          ))}
          <a href="/CV.png" download="Fiqadu_Diriba_CV.png" className="btn-primary text-center mt-2">
            Download CV
          </a>
        </div>
      )}

      {/* Dot nav sidebar */}
      <nav className="dot-nav hidden lg:flex" aria-label="Section navigation">
        {NAV_LINKS.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            onClick={e => scrollTo(e, href)}
            title={label}
            className={`dot-nav-item ${active === href ? 'active' : ''}`}
            aria-label={label}
          />
        ))}
      </nav>
    </header>
  );
}
