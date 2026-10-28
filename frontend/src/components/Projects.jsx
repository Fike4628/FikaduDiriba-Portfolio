import { useState, useEffect } from 'react';
import useReveal from '../hooks/useReveal';
import useTilt from '../hooks/useTilt';
import axios from 'axios';

/* ─────────────────────────────────────────────────────────────
   FEATURED PROJECT  (coming soon / in development)
   This is the big showcase card at the top.
───────────────────────────────────────────────────────────── */
const FEATURED_PROJECT = {
  id: 0,
  title: 'Agro Market Management System',
  description:
    'A web-based platform that connects farmers and buyers directly, allowing farmers to list products and customers to browse and purchase them efficiently. Solving real agricultural supply-chain problems in Ethiopia.',
  tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL'],
  github: 'https://github.com/Fike4628/agro-market',
  live: '#',
  color: '#22c55e',
  image: '/projects/AgroMarketManagementSystem.png',
  emoji: '🌾',
  status: 'In Development',
};

/* ─────────────────────────────────────────────────────────────
   BUILT PROJECTS  (already completed / being worked on)
   image: drop files in  frontend/public/projects/
   e.g.  /projects/rental-house.png
   Leave null to show the animated placeholder.
───────────────────────────────────────────────────────────── */
const BUILT_PROJECTS = [
  {
    id: 1,
    title: 'Rental House System',
    description:
      'Property listing and rental management platform with search, filter and booking functionality for landlords and tenants.',
    tech: ['React', 'Node.js', 'MySQL'],
    github: 'https://github.com/Fike4628/Rental-house-system',
    live: '#',
    color: '#f59e0b',
    image: '/projects/RentalHouseSystem.png',
    emoji: '🏠',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'School Management System',
    description:
      'Full-featured school ERP with student enrollment, grade management, attendance tracking and teacher dashboards.',
    tech: ['React', 'Node.js', 'MySQL'],
    github: 'https://github.com/Fike4628/sssms',
    live: '#',
    color: '#3b82f6',
    image: '/projects/SchoolManagementSystem.png',
    emoji: '🎓',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Health Center Management System',
    description:
      'Digital health records, appointment scheduling and patient management system for local health centers.',
    tech: ['React', 'Express', 'MySQL'],
    github: 'https://github.com/Fike4628/Sagure-HCMS',
    live: '#',
    color: '#ef4444',
    image: '/projects/HealthCenterManagementSystem.png',
    emoji: '🏥',
    status: 'Completed',
  },
  {
    id: 4,
    title: 'Ethiopia Orthodox Hymns',
    description:
      'Mobile-friendly app for browsing, searching and playing Ethiopian Orthodox Church hymns with audio playback.',
    tech: ['JavaScript', 'PHP', 'MySQL'],
    github: 'https://github.com/Fike4628/orthodox_hymns',
    live: 'https://ethiopia-orthodox-hymns.infinityfree.me/',
    color: '#a78bfa',
    image: '/projects/EthiopiaOrthodoxHymns.png',
    emoji: '🎵',
    status: 'Completed',
  },
  {
    id: 5,
    title: 'E-Learning Platform',
    description:
      'Online learning platform with course creation, video lessons, quizzes and student progress tracking.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    github: 'https://github.com/Fike4628/FDTechnova',
    live: '#',
    color: '#8b5cf6',
    image: '/projects/E-Learning.png',
    emoji: '📚',
    status: 'Completed',
  },
  {
    id: 6,
    title: 'Sport League Hub',
    description:
      'Sports league management with team standings, match schedules, player stats and live score updates.',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/Fike4628/Sagure-Town-eague-Hub',
    live: '#',
    color: '#06b6d4',
    image: '/projects/SportLeagueHub.png',
    emoji: '🏆',
    status: 'Completed',
  },
];

const CATEGORIES = ['All', 'React', 'Node.js', 'MySQL', 'Express'];

/* ─── Animated thumbnail (placeholder until real image added) */
function ProjectThumb({ project, size = 'card' }) {
  const isFeatured = size === 'featured';
  return (
    <div className={`relative overflow-hidden w-full ${isFeatured ? 'min-h-[280px]' : 'aspect-video'}`}>
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
      ) : (
        <div
          className="project-img w-full h-full flex flex-col items-center justify-center gap-3 relative"
          style={{ background: `linear-gradient(135deg, ${project.color}18 0%, #0a0f1e 100%)` }}
        >
          {/* Pulsing rings */}
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            {[80, 128, 176].map((s, i) => (
              <div key={i} className="absolute rounded-full border"
                style={{
                  width: s, height: s,
                  borderColor: `${project.color}22`,
                  animation: `orbitSpin ${10 + i * 4}s linear infinite`,
                  animationDirection: i % 2 === 0 ? 'normal' : 'reverse',
                }} />
            ))}
          </div>
          {/* Glow */}
          <div className="absolute inset-0"
            style={{ background: `radial-gradient(circle at 50% 60%, ${project.color}18 0%, transparent 65%)` }} />
          {/* Emoji */}
          <span className="relative z-10 select-none"
            style={{
              fontSize: isFeatured ? '5rem' : '3.2rem',
              filter: `drop-shadow(0 0 18px ${project.color}80)`,
              animation: 'float 3.5s ease-in-out infinite',
            }}>
            {project.emoji}
          </span>
          {/* Scanlines */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)' }} />
        </div>
      )}

      {/* Slide-up View overlay */}
      <div className="project-overlay h-[42%]">
        <a href={project.live} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 text-white font-semibold text-sm px-5 py-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 hover:bg-white/30 transition-all duration-200 hover:scale-105">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 0 1-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
          View Project
        </a>
      </div>

      {/* Accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />
    </div>
  );
}

/* ─── Regular project card ─────────────────────────────── */
function ProjectCard({ project }) {
  const tiltRef = useTilt({ maxTilt: 10, scale: 1.03, glare: true });
  return (
    <div ref={tiltRef}
      className="project-card glass-card rounded-2xl overflow-hidden group relative flex flex-col"
      style={{ border: `1px solid ${project.color}18` }}>

      <ProjectThumb project={project} />

      <div className="p-5 flex flex-col flex-1 space-y-3">
        {/* Status badge */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}25` }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: project.color }} />
            {project.status}
          </span>
        </div>

        <h3 className="text-white font-bold text-[15px] leading-snug">
          <span className="group-hover:text-[var(--c)] transition-colors duration-300"
            style={{ '--c': project.color }}>
            {project.title}
          </span>
        </h3>

        <p className="text-[#94a3b8] text-sm leading-relaxed line-clamp-2 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map(t => (
            <span key={t} className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border transition-all duration-200"
              style={{ color: project.color, borderColor: `${project.color}30`, background: `${project.color}10` }}>
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/5">
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#94a3b8] hover:text-white text-xs transition-colors duration-300">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            GitHub
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs transition-colors duration-300 ml-auto"
            style={{ color: `${project.color}80` }}
            onMouseEnter={e => e.currentTarget.style.color = project.color}
            onMouseLeave={e => e.currentTarget.style.color = `${project.color}80`}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 0 1-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── Featured "coming soon" card ─────────────────────────── */
function FeaturedCard({ project }) {
  const tiltRef = useTilt({ maxTilt: 5, scale: 1.01, glare: true });
  return (
    <div ref={tiltRef} className="rounded-2xl overflow-hidden cursor-default group relative"
      style={{
        background: 'linear-gradient(135deg, #0e1a2b 0%, #0a1620 100%)',
        border: `1px solid ${project.color}30`,
        boxShadow: `0 0 40px ${project.color}10, 0 0 0 1px ${project.color}15`,
      }}>

      {/* Top accent bar */}
      <div className="h-1 w-full"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />

      <div className="grid md:grid-cols-[1fr_1.15fr]">

        {/* Left – info */}
        <div className="p-8 md:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            {/* Badges row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}35` }}>
                🚀 Coming Soon
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-yellow-400/10 text-yellow-400 border border-yellow-400/25">
                ⭐ Featured
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#00d4ff10] text-[#00d4ff] border border-[#00d4ff25]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
                In Development
              </span>
            </div>

            <div>
              <h3 className="text-white font-black text-2xl md:text-3xl leading-tight mb-3">
                {project.title}
              </h3>
              <p className="text-[#94a3b8] leading-relaxed text-sm md:text-base">
                {project.description}
              </p>
            </div>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span key={t} className="text-xs font-mono px-3 py-1 rounded-full border"
                  style={{ color: project.color, borderColor: `${project.color}35`, background: `${project.color}12` }}>
                  {t}
                </span>
              ))}
            </div>

            {/* Progress bar – visual only */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-[#94a3b8]">Development Progress</span>
                <span style={{ color: project.color }} className="font-mono font-semibold">35%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[#1a2a3a] overflow-hidden">
                <div className="h-full rounded-full progress-bar-fill"
                  style={{ width: '35%', background: `linear-gradient(90deg, ${project.color}88, ${project.color})` }} />
              </div>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2 text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              Follow on GitHub
            </a>
            <a href={project.live} target="_blank" rel="noopener noreferrer"
              className="btn-secondary flex items-center gap-2 text-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              Preview (Soon)
            </a>
          </div>
        </div>

        {/* Right – thumbnail */}
        <div className="project-card relative min-h-[280px]">
          <ProjectThumb project={project} size="featured" />
        </div>
      </div>
    </div>
  );
}

/* ─── Main section ─────────────────────────────────────────── */
export default function Projects() {
  const [builtProjects,    setBuiltProjects]    = useState(BUILT_PROJECTS);
  const [featuredProject,  setFeaturedProject]  = useState(FEATURED_PROJECT);
  const [activeFilter,     setActiveFilter]     = useState('All');

  const headerRef   = useReveal(0.1);
  const featRef     = useReveal(0.1);
  const builtHeader = useReveal(0.1);
  const gridRef     = useReveal(0.1);

  // Merge API projects with static data
  // - API featured=1 → replaces or adds to featured section
  // - API featured=0 → appends to What I'm Building (if not already in static list)
  useEffect(() => {
    axios.get('/api/projects')
      .then(res => {
        const data = res.data.data;
        if (!Array.isArray(data) || !data.length) return;

        const parse = p => ({
          ...p,
          tech:   Array.isArray(p.tech) ? p.tech : (p.tech ? JSON.parse(p.tech) : []),
          image:  p.image || null,
          status: p.featured ? 'In Development' : 'Completed',
          color:  p.color || '#00d4ff',
          emoji:  p.emoji || '🚀',
        });

        // Featured from DB (take the latest one if multiple)
        const dbFeatured = data.filter(p => p.featured == 1);
        if (dbFeatured.length > 0) {
          // Use the DB featured project (most recent)
          setFeaturedProject(parse(dbFeatured[0]));
        }

        // Non-featured from DB — append only if not already in static list
        const dbBuilt = data.filter(p => p.featured != 1);
        if (dbBuilt.length > 0) {
          const extras = dbBuilt.filter(dbP =>
            !BUILT_PROJECTS.some(sp =>
              sp.title.toLowerCase() === dbP.title?.toLowerCase()
            )
          );
          if (extras.length > 0) {
            setBuiltProjects(prev => [...prev, ...extras.map(parse)]);
          }
        }
      })
      .catch(() => {});
  }, []);

  const filtered = activeFilter === 'All'
    ? builtProjects
    : builtProjects.filter(p => {
        const tech = Array.isArray(p.tech) ? p.tech : [];
        return tech.includes(activeFilter);
      });

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0d1b2a 0%, #0a0f1e 100%)' }}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.04) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Featured ── */}
        <div ref={headerRef} className="reveal mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="section-number">04 ——</span>
            <span className="section-number">Next Big Thing</span>
          </div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Project</span>
          </h2>
          <p className="text-[#94a3b8] mt-2 max-w-xl">
            The project I'm currently designing and building — coming to life soon.
          </p>
        </div>

        <div ref={featRef} className="reveal mb-20">
          <FeaturedCard project={featuredProject} />
        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00d4ff20] to-transparent" />
          <span className="text-[#94a3b8] text-xs font-mono tracking-widest uppercase px-2">What I've Built</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#00d4ff20] to-transparent" />
        </div>

        {/* ── What I'm Building ── */}
        <div ref={builtHeader} className="reveal mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="section-number">04b ——</span>
            <span className="section-number">What I'm Building</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="section-title">
                My Projects &amp; <span className="gradient-text">Side Projects</span>
              </h2>
              <p className="text-[#94a3b8] mt-2 max-w-xl">
                Real-world applications I've built and continue to improve.
              </p>
            </div>
            <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-full self-start sm:self-auto shrink-0">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 font-mono text-sm font-semibold">
                {builtProjects.length} Projects Built
              </span>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-[#00d4ff] text-[#0a0f1e] shadow-[0_0_16px_#00d4ff50]'
                  : 'glass-card text-[#94a3b8] hover:text-[#00d4ff] hover:border-[#00d4ff30]'
              }`}>
              {cat}
              {cat !== 'All' && (
                <span className="ml-1.5 opacity-60">
                  ({builtProjects.filter(p => {
                    const tech = Array.isArray(p.tech) ? p.tech : [];
                    return tech.includes(cat);
                  }).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div ref={gridRef} className="reveal">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-[#94a3b8]">
              <p className="text-4xl mb-3">🔍</p>
              <p>No projects match this filter.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
