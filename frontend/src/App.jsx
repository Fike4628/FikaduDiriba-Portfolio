import { useEffect, useState } from 'react';
import CustomCursor       from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar             from './components/Navbar';
import Hero               from './components/Hero';
import About              from './components/About';
import Skills             from './components/Skills';
import Experience         from './components/Experience';
import Projects           from './components/Projects';
import CV                 from './components/CV';
import Contact            from './components/Contact';
import Footer             from './components/Footer';
import AdminLogin         from './admin/AdminLogin';
import AdminDashboard     from './admin/AdminDashboard';

const isAdminRoute = () =>
  window.location.pathname === '/admin' ||
  window.location.pathname.startsWith('/admin/');

export default function App() {
  const [adminAuthed,  setAdminAuthed]  = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(isAdminRoute());

  // Mark body so CSS can show/hide custom cursor
  useEffect(() => {
    if (isAdminRoute()) {
      document.body.classList.add('admin-page');
    } else {
      document.body.classList.remove('admin-page');
    }
  }, []);

  // Verify existing JWT when landing on /admin
  useEffect(() => {
    if (!isAdminRoute()) return;
    const t = localStorage.getItem('admin_token');
    if (!t) { setCheckingAuth(false); return; }
    import('axios').then(({ default: axios }) => {
      axios.get('/api/admin/verify', { headers: { Authorization: `Bearer ${t}` } })
        .then(() => setAdminAuthed(true))
        .catch(() => localStorage.removeItem('admin_token'))
        .finally(() => setCheckingAuth(false));
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setAdminAuthed(false);
  };

  // ── Admin route ──────────────────────────────────────────
  if (isAdminRoute()) {
    if (checkingAuth) {
      return (
        <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center">
          <svg className="w-8 h-8 animate-spin text-[#00d4ff]" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
          </svg>
        </div>
      );
    }
    if (!adminAuthed) {
      return <AdminLogin onLogin={() => setAdminAuthed(true)} />;
    }
    return <AdminDashboard onLogout={handleLogout} />;
  }

  // ── Portfolio route ──────────────────────────────────────
  return (
    <div className="relative min-h-screen bg-[#0a0f1e] overflow-x-hidden">
      <ParticleBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <CV />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}

function ScrollToTop() {
  const handleClick = () => window.scrollTo({ top: 0, behavior: 'instant' });

  useEffect(() => {
    const btn = document.getElementById('scroll-top-btn');
    if (!btn) return;
    const toggle = () => {
      btn.style.opacity       = window.scrollY > 400 ? '1' : '0';
      btn.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
    };
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  return (
    <button
      id="scroll-top-btn"
      onClick={handleClick}
      aria-label="Scroll to top"
      style={{ opacity: 0, pointerEvents: 'none' }}
      className="fixed bottom-8 right-8 z-50 w-11 h-11 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#1a6bff] flex items-center justify-center shadow-lg shadow-[#00d4ff40] transition-all duration-300 hover:scale-110 hover:shadow-[0_0_25px_#00d4ff80]"
    >
      <svg className="w-5 h-5 text-[#0a0f1e]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path d="M18 15l-6-6-6 6"/>
      </svg>
    </button>
  );
}
