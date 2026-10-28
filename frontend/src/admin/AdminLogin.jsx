import { useState } from 'react';
import useAuth from './useAuth';

export default function AdminLogin({ onLogin }) {
  const { login } = useAuth();
  const [form, setForm]     = useState({ username: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoad]  = useState(false);
  const [show, setShow]     = useState(false);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setError(''); setLoad(true);
    try {
      await login(form.username, form.password);
      onLogin();
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check credentials.');
    } finally {
      setLoad(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1b2a 100%)' }}>

      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#1a6bff] flex items-center justify-center text-[#0a0f1e] font-black text-2xl mx-auto mb-4 shadow-[0_0_30px_#00d4ff40]">
            FD
          </div>
          <h1 className="text-2xl font-black text-white">Admin Dashboard</h1>
          <p className="text-[#94a3b8] text-sm mt-1">Sign in to manage your portfolio</p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8 space-y-5"
          style={{ border: '1px solid rgba(0,212,255,0.2)', boxShadow: '0 0 40px rgba(0,212,255,0.05)' }}>

          <form onSubmit={submit} className="space-y-4">
            {/* Username */}
            <div className="space-y-1.5">
              <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">Username</label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <input name="username" type="text" value={form.username} onChange={handle} required
                  placeholder="admin username"
                  className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl pl-10 pr-4 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff15] transition-all duration-300" />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">Password</label>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input name="password" type={show ? 'text' : 'password'} value={form.password} onChange={handle} required
                  placeholder="••••••••"
                  className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl pl-10 pr-10 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff15] transition-all duration-300" />
                <button type="button" onClick={() => setShow(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#00d4ff] transition-colors">
                  {show
                    ? <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm flex items-center gap-2">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 mt-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? (
                <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Signing in...</>
              ) : (
                <><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>Sign In</>
              )}
            </button>
          </form>

          <div className="pt-2 border-t border-[#ffffff08] text-center">
            <a href="/" className="text-[#94a3b8] text-xs hover:text-[#00d4ff] transition-colors">
              ← Back to Portfolio
            </a>
          </div>
        </div>

        <p className="text-center text-[#94a3b8] text-xs mt-6">
          Fikadu Diriba Portfolio Admin • {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
}
