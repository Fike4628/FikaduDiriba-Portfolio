import { useState } from 'react';
import axios from 'axios';

export default function SettingsPage({ token, onLogout, admin }) {
  const [form, setForm] = useState({
    currentPassword: '',
    newUsername: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew,     setShowNew]     = useState(false);
  const [loading,     setLoading]     = useState(false);
  const [msg,         setMsg]         = useState(null); // { type: 'success'|'error', text }

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setMsg(null);

    if (!form.currentPassword) {
      setMsg({ type: 'error', text: 'Current password is required.' }); return;
    }
    if (!form.newUsername && !form.newPassword) {
      setMsg({ type: 'error', text: 'Enter a new username or new password.' }); return;
    }
    if (form.newPassword && form.newPassword !== form.confirmPassword) {
      setMsg({ type: 'error', text: 'New passwords do not match.' }); return;
    }
    if (form.newPassword && form.newPassword.length < 6) {
      setMsg({ type: 'error', text: 'New password must be at least 6 characters.' }); return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        '/api/admin/change-credentials',
        {
          currentPassword: form.currentPassword,
          newUsername:     form.newUsername  || undefined,
          newPassword:     form.newPassword  || undefined,
        },
        { headers: { Authorization: `Bearer ${token()}` } }
      );
      setMsg({ type: 'success', text: res.data.message });
      setForm({ currentPassword: '', newUsername: '', newPassword: '', confirmPassword: '' });
      // Force re-login after 2s since JWT may be stale
      setTimeout(() => onLogout(), 2000);
    } catch (err) {
      setMsg({ type: 'error', text: err.response?.data?.message || 'Update failed.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-white font-bold text-lg">Settings</h2>
        <p className="text-[#94a3b8] text-sm">Manage your admin account credentials.</p>
      </div>

      {/* Current info card */}
      <div className="glass-card rounded-2xl p-5 flex items-center gap-4"
        style={{ border: '1px solid rgba(0,212,255,0.15)' }}>
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#1a6bff] flex items-center justify-center text-[#0a0f1e] font-black text-lg flex-shrink-0">
          {admin?.username?.[0]?.toUpperCase() || 'A'}
        </div>
        <div>
          <p className="text-white font-semibold">{admin?.username || 'Admin'}</p>
          <p className="text-[#94a3b8] text-xs mt-0.5">Administrator · Portfolio Manager</p>
        </div>
        <div className="ml-auto">
          <span className="text-xs px-3 py-1 rounded-full bg-[#00d4ff15] text-[#00d4ff] border border-[#00d4ff25]">
            Active
          </span>
        </div>
      </div>

      {/* Change credentials form */}
      <form onSubmit={submit} className="glass-card rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(0,212,255,0.15)' }}>

        <div className="px-6 py-4 border-b border-[#ffffff08]">
          <h3 className="text-white font-semibold text-sm">Change Credentials</h3>
          <p className="text-[#94a3b8] text-xs mt-0.5">
            Fill only the fields you want to change. Current password is always required.
          </p>
        </div>

        <div className="px-6 py-5 space-y-4">

          {/* Current password — always required */}
          <div className="space-y-1.5">
            <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">
              Current Password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <input name="currentPassword" type={showCurrent ? 'text' : 'password'}
                value={form.currentPassword} onChange={handle} required
                placeholder="Enter current password"
                className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl pl-10 pr-10 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff10] transition-all" />
              <button type="button" onClick={() => setShowCurrent(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#00d4ff] transition-colors">
                {showCurrent
                  ? <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            </div>
          </div>

          <div className="h-px bg-[#ffffff08]" />

          {/* New username */}
          <div className="space-y-1.5">
            <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">
              New Username <span className="text-[#64748b] normal-case font-normal">(leave blank to keep current)</span>
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
              <input name="newUsername" type="text"
                value={form.newUsername} onChange={handle}
                placeholder={`Current: ${admin?.username || 'fikadu'}`}
                className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl pl-10 pr-4 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff10] transition-all" />
            </div>
          </div>

          {/* New password */}
          <div className="space-y-1.5">
            <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">
              New Password <span className="text-[#64748b] normal-case font-normal">(leave blank to keep current)</span>
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <input name="newPassword" type={showNew ? 'text' : 'password'}
                value={form.newPassword} onChange={handle}
                placeholder="Min. 6 characters"
                className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl pl-10 pr-10 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff10] transition-all" />
              <button type="button" onClick={() => setShowNew(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#00d4ff] transition-colors">
                {showNew
                  ? <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                }
              </button>
            </div>
          </div>

          {/* Confirm new password */}
          {form.newPassword && (
            <div className="space-y-1.5">
              <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">
                Confirm New Password
              </label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/>
                </svg>
                <input name="confirmPassword" type="password"
                  value={form.confirmPassword} onChange={handle}
                  placeholder="Re-enter new password"
                  className={`w-full bg-[#0a1628] border rounded-xl pl-10 pr-4 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none transition-all ${
                    form.confirmPassword && form.confirmPassword !== form.newPassword
                      ? 'border-red-500/50 focus:border-red-500'
                      : 'border-[#ffffff10] focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff10]'
                  }`} />
              </div>
              {form.confirmPassword && form.confirmPassword !== form.newPassword && (
                <p className="text-red-400 text-xs">Passwords do not match</p>
              )}
            </div>
          )}

          {/* Feedback */}
          {msg && (
            <div className={`rounded-xl px-4 py-3 text-sm font-medium flex items-start gap-2 ${
              msg.type === 'success'
                ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                : 'bg-red-500/10 border border-red-500/30 text-red-400'
            }`}>
              {msg.type === 'success'
                ? <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                : <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              }
              <span>{msg.text}</span>
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#ffffff08]">
          <button type="submit" disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3 disabled:opacity-60">
            {loading
              ? <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Updating...</>
              : <><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>Save Changes</>
            }
          </button>
          {msg?.type === 'success' && (
            <p className="text-center text-[#94a3b8] text-xs mt-2">
              You will be logged out automatically in 2 seconds...
            </p>
          )}
        </div>
      </form>

      {/* Info note */}
      <div className="glass-card rounded-xl px-5 py-4 flex items-start gap-3">
        <span className="text-[#00d4ff] text-lg flex-shrink-0">ℹ️</span>
        <p className="text-[#94a3b8] text-xs leading-relaxed">
          Credentials are stored in <code className="text-[#00d4ff] bg-[#00d4ff10] px-1.5 py-0.5 rounded font-mono">backend/.env</code>.
          After changing, you'll be logged out and must sign in with your new credentials.
          Restart the backend server after making changes.
        </p>
      </div>
    </div>
  );
}
