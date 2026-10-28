import { useEffect, useState } from 'react';
import axios from 'axios';

function StatCard({ label, value, icon, color, sub }) {
  return (
    <div className="glass-card rounded-2xl p-5 flex items-start justify-between hover:border-opacity-40 transition-all duration-300 group"
      style={{ border: `1px solid ${color}25` }}>
      <div>
        <p className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
        <p className="text-3xl font-black text-white group-hover:scale-105 transition-transform origin-left"
          style={{ color }}>{value ?? '—'}</p>
        {sub && <p className="text-[#94a3b8] text-xs mt-1">{sub}</p>}
      </div>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${color}15`, color }}>
        {icon}
      </div>
    </div>
  );
}

export default function DashboardHome({ token, onNavigate }) {
  const [stats, setStats]       = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    const h = { Authorization: `Bearer ${token()}` };
    Promise.all([
      axios.get('/api/admin/stats',    { headers: h }),
      axios.get('/api/admin/messages', { headers: h }),
    ]).then(([s, m]) => {
      setStats(s.data.data);
      setMessages(m.data.data?.slice(0, 5) || []);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <svg className="w-8 h-8 animate-spin text-[#00d4ff]" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
      </svg>
    </div>
  );

  return (
    <div className="space-y-6">

      {/* Welcome */}
      <div className="gradient-border rounded-2xl">
        <div className="p-6 flex items-center justify-between">
          <div>
            <h2 className="text-white font-bold text-xl">Welcome back, Fikadu 👋</h2>
            <p className="text-[#94a3b8] text-sm mt-1">Here's what's happening with your portfolio.</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-[#00d4ff] font-mono text-sm">{new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })}</p>
            <p className="text-[#94a3b8] text-xs mt-0.5">{new Date().getFullYear()}</p>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Projects" value={stats?.projects} color="#00d4ff"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>}
          sub="In your portfolio" />
        <StatCard label="Messages" value={stats?.messages} color="#22c55e"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}
          sub="All time received" />
        <StatCard label="Unread" value={stats?.unread} color="#f59e0b"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>}
          sub="Need your attention" />
        <StatCard label="Skills" value={stats?.skills} color="#7c3aed"
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
          sub="Technologies listed" />
      </div>

      {/* Recent messages */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#ffffff08]">
          <h3 className="text-white font-semibold text-sm">Recent Messages</h3>
          <button onClick={() => onNavigate('messages')}
            className="text-[#00d4ff] text-xs hover:underline">View all →</button>
        </div>

        {messages.length === 0 ? (
          <div className="text-center py-10 text-[#94a3b8] text-sm">No messages yet.</div>
        ) : (
          <div className="divide-y divide-[#ffffff05]">
            {messages.map(msg => (
              <div key={msg.id} className="flex items-start gap-3 px-5 py-3.5 hover:bg-[#ffffff04] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#00d4ff15] border border-[#00d4ff25] flex items-center justify-center text-[#00d4ff] font-bold text-sm flex-shrink-0">
                  {msg.name?.[0]?.toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-white text-sm font-medium truncate">{msg.name}</p>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!msg.read_at && <span className="w-2 h-2 rounded-full bg-[#00d4ff]" title="Unread" />}
                      <p className="text-[#94a3b8] text-[10px]">{new Date(msg.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <p className="text-[#94a3b8] text-xs truncate">{msg.subject}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => onNavigate('projects')}
          className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:border-[#00d4ff30] transition-all duration-300 group text-left">
          <div className="w-10 h-10 rounded-xl bg-[#00d4ff15] border border-[#00d4ff25] flex items-center justify-center text-[#00d4ff] group-hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Add Project</p>
            <p className="text-[#94a3b8] text-xs">Create a new project entry</p>
          </div>
        </button>
        <button onClick={() => onNavigate('messages')}
          className="glass-card rounded-2xl p-5 flex items-center gap-4 hover:border-[#22c55e30] transition-all duration-300 group text-left">
          <div className="w-10 h-10 rounded-xl bg-[#22c55e15] border border-[#22c55e25] flex items-center justify-center text-[#22c55e] group-hover:scale-110 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Read Messages</p>
            <p className="text-[#94a3b8] text-xs">{stats?.unread || 0} unread messages</p>
          </div>
        </button>
      </div>
    </div>
  );
}
