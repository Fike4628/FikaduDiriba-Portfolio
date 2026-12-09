const QUICK_LINKS = [
  { label: 'Home',       href: '#home' },
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'CV',         href: '#cv' },
  { label: 'Contact',    href: '#contact' },
];

const SOCIALS = [
  { label: 'GitHub',   href: 'https://github.com/Fike4628/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/https://www.linkedin.com/in/fike4628' },
  { label: 'X',        href: 'https://x.com/fike4628' },
  { label: 'Bluesky',  href: 'https://bsky.app/profile/fikadu.bsky.social' },
  { label: 'Reddit',   href: 'https://reddit.com/u/fikadu_diriba' },
  { label: 'Medium',   href: 'https://medium.com/@fikadu-diriba' },
];

function SocialIcon({ label }) {
  if (label === 'GitHub') return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
  if (label === 'LinkedIn') return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
  if (label === 'X') return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
  if (label === 'Bluesky') return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 2.085.139 3.025.215 4.228.357 5.358c.421 3.328.875 6.684 1.197 10.03.105 1.038.21 2.11 1.126 2.723 1.143.754 2.75.478 4.018.162 2.52-.628 5.032-1.686 7.302-3.068-.07.033-.128.067-.2.1-1.875 1.013-4.122 2.034-5.984 2.493-.875.214-1.969.491-2.77-.027-.568-.368-.63-1.106-.716-1.91-.332-3.246-.786-6.499-1.196-9.72-.095-.755-.14-1.582.245-2.07.362-.46 1.02-.557 1.726-.106C8.02 5.46 10.76 9.184 12 11.268c1.24-2.084 3.98-5.808 6.695-7.563.706-.45 1.364-.354 1.726.106.385.488.34 1.315.245 2.07-.41 3.221-.864 6.474-1.196 9.72-.086.804-.148 1.542-.716 1.91-.801.518-1.895.241-2.77.027-1.862-.459-4.109-1.48-5.984-2.493-.072-.033-.13-.067-.2-.1 2.27 1.382 4.782 2.44 7.302 3.068 1.268.316 2.875.592 4.018-.162.916-.613 1.021-1.685 1.126-2.723.322-3.346.776-6.702 1.197-10.03.142-1.13.218-2.333-.545-3.273-.659-.819-1.664-1.141-4.3.72C16.046 4.747 13.087 8.686 12 10.8z"/>
    </svg>
  );
  if (label === 'Reddit') return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
    </svg>
  );
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
    </svg>
  );
}

const scrollTo = (e, href) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: 'instant' });
};

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 border-t border-[#00d4ff10]"
      style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #060c18 100%)' }}>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#00d4ff40] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#1a6bff] flex items-center justify-center text-[#0a0f1e] font-black text-sm">
                FD
              </div>
              <span className="font-bold text-white text-lg">
                Fiqadu <span className="text-[#00d4ff]">Diriba</span>
              </span>
            </div>
            <p className="text-[#94a3b8] text-sm leading-relaxed">
              Build · Learn · Create · Make an Impact
            </p>
            <div className="glass-card rounded-xl p-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 opacity-10"
                style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }} />
              <p className="text-[#94a3b8] text-xs italic leading-relaxed">
                "Big dreams.<br />Small steps.<br />
                <span className="text-[#00d4ff] not-italic font-medium">Real progress."</span>
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-widest">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_LINKS.map(({ label, href }) => (
                <a key={href} href={href} onClick={e => scrollTo(e, href)}
                  className="text-[#94a3b8] text-sm hover:text-[#00d4ff] transition-colors duration-300 hover:translate-x-1 inline-block">
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-widest">Connect With Me</h4>
            <div className="grid grid-cols-2 gap-3">
              {SOCIALS.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#94a3b8] text-sm hover:text-[#00d4ff] transition-all duration-300 group">
                  <span className="text-[#00d4ff] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    <SocialIcon label={label} />
                  </span>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#00d4ff10] pt-6 flex flex-col items-center justify-center gap-2 text-center">
          <p className="text-[#94a3b8] text-sm">© 2027 Fiqadu Diriba. All rights reserved.</p>
          <p className="text-[#94a3b8] text-sm flex items-center gap-1.5">
            Made with <span className="text-red-500 animate-pulse">♥</span> in Ethiopia <span>🇪🇹</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
