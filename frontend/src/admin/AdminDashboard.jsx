import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuth from './useAuth';
import DashboardHome from './DashboardHome';
import MessagesPage from './MessagesPage';
import ProjectsPage from './ProjectsPage';
import SettingsPage from './SettingsPage';

const NAV_ITEMS = [
  {
    id: 'dashboard', label: 'Dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
  },
  {
    id: 'messages', label: 'Messages',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    id: 'projects', label: 'Projects',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <polygon points="12 2 2 7 12 12 22 7 12 2"/>
        <polyline points="2 17 12 22 22 17"/>
        <polyline points="2 12 12 17 22 12"/>
      </svg>
    ),
  },
  {
    id: 'settings', label: 'Settings',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    ),
  },
];

export default function AdminDashboard({ onLogout }) {
  const { admin, token } = useAuth();
  const [page,      setPage]      = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen,setMobileOpen]= useState(false);
  const [unread,    setUnread]    = useState(0);

  useEffect(() => {
    axios.get('/api/admin/stats', { headers: { Authorization: `Bearer ${token()}` } })
      .then(res => setUnread(res.data.data?.unread || 0))
      .catch(() => {});
  }, [page]);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-[#00d4ff15] ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00d4ff] to-[#1a6bff] flex items-center justify-center text-[#0a0f1e] font-black text-sm flex-shrink-0">
          FD
        </div>
        {!collapsed && (
          <div>
            <p className="text-white font-bold text-sm leading-tight">Admin Panel</p>
            <p className="text-[#00d4ff] text-xs">Portfolio Manager</p>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {NAV_ITEMS.map(item => (
          <button key={item.id}
            onClick={() => { setPage(item.id); setMobileOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group relative
              ${page === item.id
                ? 'bg-[#00d4ff15] text-[#00d4ff] border border-[#00d4ff25]'
                : 'text-[#94a3b8] hover:bg-[#ffffff08] hover:text-white'
              } ${collapsed ? 'justify-center' : ''}`}>
            <span className="flex-shrink-0">{item.icon}</span>
            {!collapsed && <span>{item.label}</span>}
            {item.id === 'messages' && unread > 0 && (
              <span className={`${collapsed ? 'absolute -top-1 -right-1' : 'ml-auto'} bg-[#00d4ff] text-[#0a0f1e] text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center`}>
                {unread}
              </span>
            )}
            {collapsed && (
              <span className="absolute left-full ml-2 px-2 py-1 bg-[#0e1a2b] border border-[#00d4ff20] text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity">
                {item.label}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-[#00d4ff15] p-3 space-y-2">
        {!collapsed && (
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-[#ffffff05]">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#1a6bff] flex items-center justify-center text-[#0a0f1e] text-xs font-black flex-shrink-0">
              {admin?.username?.[0]?.toUpperCase() || 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">{admin?.username || 'Admin'}</p>
              <p className="text-[#94a3b8] text-[10px]">Administrator</p>
            </div>
          </div>
        )}
        <a href="/" target="_blank" rel="noopener noreferrer"
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[#94a3b8] hover:text-[#00d4ff] hover:bg-[#00d4ff08] text-sm transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}>
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          {!collapsed && 'View Site'}
        </a>
        <button onClick={onLogout}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[#94a3b8] hover:text-red-400 hover:bg-red-400/10 text-sm transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}>
          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          {!collapsed && 'Logout'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex" style={{ cursor: 'default' }}>

      {/* Desktop sidebar */}
      <aside className={`hidden md:flex flex-col flex-shrink-0 relative transition-all duration-300 border-r border-[#00d4ff10] ${collapsed ? 'w-16' : 'w-56'}`}
        style={{ background: 'linear-gradient(180deg, #0d1b2a 0%, #0a0f1e 100%)' }}>
        {/* Collapse toggle */}
        <button onClick={() => setCollapsed(c => !c)}
          className="absolute top-16 -right-3 w-6 h-6 bg-[#0d1b2a] border border-[#00d4ff25] rounded-full flex items-center justify-center text-[#94a3b8] hover:text-[#00d4ff] transition-colors z-10">
          <svg className={`w-3 h-3 transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-56 border-r border-[#00d4ff10] z-50"
            style={{ background: 'linear-gradient(180deg, #0d1b2a 0%, #0a0f1e 100%)' }}>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-14 border-b border-[#00d4ff10] flex items-center justify-between px-4 md:px-6 flex-shrink-0"
          style={{ background: 'rgba(10,15,30,0.95)', backdropFilter: 'blur(12px)' }}>
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(o => !o)}
              className="md:hidden w-8 h-8 flex items-center justify-center text-[#94a3b8] hover:text-[#00d4ff] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <h1 className="text-white font-bold text-base capitalize">{page}</h1>
          </div>
          <div className="flex items-center gap-3">
            {unread > 0 && (
              <button onClick={() => setPage('messages')}
                className="flex items-center gap-1.5 glass-card px-3 py-1 rounded-full text-xs text-[#00d4ff] hover:border-[#00d4ff50] transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
                {unread} unread
              </button>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {page === 'dashboard' && <DashboardHome token={token} onNavigate={setPage} />}
          {page === 'messages'  && <MessagesPage  token={token} />}
          {page === 'projects'  && <ProjectsPage  token={token} />}
          {page === 'settings'  && <SettingsPage  token={token} onLogout={onLogout} admin={admin} />}
        </main>
      </div>
    </div>
  );
}
