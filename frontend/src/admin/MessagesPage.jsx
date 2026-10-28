import { useEffect, useState } from 'react';
import axios from 'axios';

export default function MessagesPage({ token }) {
  const [messages,  setMessages]  = useState([]);
  const [selected,  setSelected]  = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [filter,    setFilter]    = useState('all'); // all | unread | read

  const headers = { Authorization: `Bearer ${token()}` };

  const load = () => {
    setLoading(true);
    axios.get('/api/admin/messages', { headers })
      .then(res => setMessages(res.data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    await axios.patch(`/api/admin/messages/${id}/read`, {}, { headers });
    setMessages(m => m.map(x => x.id === id ? { ...x, read_at: new Date().toISOString() } : x));
    if (selected?.id === id) setSelected(s => ({ ...s, read_at: new Date().toISOString() }));
  };

  const del = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    await axios.delete(`/api/admin/messages/${id}`, { headers });
    setMessages(m => m.filter(x => x.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const filtered = messages.filter(m => {
    if (filter === 'unread') return !m.read_at;
    if (filter === 'read')   return !!m.read_at;
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-white font-bold text-lg">Messages</h2>
          <p className="text-[#94a3b8] text-sm">{messages.filter(m => !m.read_at).length} unread of {messages.length} total</p>
        </div>
        <div className="flex gap-2">
          {['all','unread','read'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 capitalize
                ${filter === f ? 'bg-[#00d4ff] text-[#0a0f1e]' : 'glass-card text-[#94a3b8] hover:text-[#00d4ff]'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 h-[calc(100vh-220px)]">
        {/* List */}
        <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto divide-y divide-[#ffffff05]">
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <svg className="w-6 h-6 animate-spin text-[#00d4ff]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12 text-[#94a3b8] text-sm">No messages found.</div>
            ) : filtered.map(msg => (
              <div key={msg.id}
                onClick={() => { setSelected(msg); if (!msg.read_at) markRead(msg.id); }}
                className={`flex items-start gap-3 px-4 py-3.5 cursor-pointer transition-colors
                  ${selected?.id === msg.id ? 'bg-[#00d4ff08] border-l-2 border-[#00d4ff]' : 'hover:bg-[#ffffff04] border-l-2 border-transparent'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${!msg.read_at ? 'bg-[#00d4ff] text-[#0a0f1e]' : 'bg-[#ffffff10] text-[#94a3b8]'}`}>
                  {msg.name?.[0]?.toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <p className={`text-sm font-medium truncate ${!msg.read_at ? 'text-white' : 'text-[#94a3b8]'}`}>{msg.name}</p>
                    <p className="text-[#94a3b8] text-[10px] flex-shrink-0 ml-2">{new Date(msg.created_at).toLocaleDateString()}</p>
                  </div>
                  <p className={`text-xs truncate ${!msg.read_at ? 'text-[#e2e8f0]' : 'text-[#64748b]'}`}>{msg.subject}</p>
                  <p className="text-[#64748b] text-xs truncate">{msg.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detail */}
        <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
          {!selected ? (
            <div className="flex-1 flex flex-col items-center justify-center text-[#94a3b8] gap-3">
              <svg className="w-12 h-12 opacity-30" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
              <p className="text-sm">Select a message to read</p>
            </div>
          ) : (
            <>
              <div className="px-5 py-4 border-b border-[#ffffff08] flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-white font-semibold text-sm">{selected.subject}</h3>
                  <p className="text-[#94a3b8] text-xs mt-0.5">{selected.name} · {selected.email}</p>
                  <p className="text-[#64748b] text-[10px] mt-0.5">{new Date(selected.created_at).toLocaleString()}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {!selected.read_at && (
                    <button onClick={() => markRead(selected.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-[#00d4ff15] text-[#00d4ff] text-xs hover:bg-[#00d4ff25] transition-colors">
                      Mark read
                    </button>
                  )}
                  <button onClick={() => del(selected.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs hover:bg-red-500/20 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <p className="text-[#e2e8f0] text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>
              <div className="px-5 py-3 border-t border-[#ffffff08]">
                <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                  className="btn-primary flex items-center justify-center gap-2 text-sm py-2.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                  Reply via Email
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
