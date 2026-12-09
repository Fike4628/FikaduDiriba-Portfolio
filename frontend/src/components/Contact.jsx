import { useState } from 'react';
import useReveal from '../hooks/useReveal';
import axios from 'axios';

const CONTACT_INFO = [
  { label: 'Email',    value: 'fiqadudiriba418@gmail.com',          href: 'mailto:fiqadudiriba418@gmail.com',          type: 'email'    },
  { label: 'Location', value: 'Asela, Ethiopia',                  href: 'https://maps.google.com/?q=Asela,Ethiopia', type: 'location' },
  { label: 'GitHub',   value: 'github.com/Fike4628',                         href: 'https://github.com/Fike4628/',                                        type: 'github'   },
  { label: 'LinkedIn', value: 'linkedin.com/in/fike4628',          href: 'https://www.linkedin.com/in/https://www.linkedin.com/in/fike4628',                      type: 'linkedin' },
];

function ContactIcon({ type }) {
  if (type === 'email') return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
  if (type === 'location') return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
  if (type === 'github') return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const titleRef = useReveal(0.1);
  const leftRef  = useReveal(0.1);
  const rightRef = useReveal(0.1);

  const [form,     setForm]     = useState(INITIAL_FORM);
  const [status,   setStatus]   = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('loading');
    setFeedback('');
    try {
      const res = await axios.post('/api/contact', form);
      setStatus('success');
      setFeedback(res.data.message || 'Message sent!');
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      setFeedback(err.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0d1b2a 100%)' }}
    >
      <div className="absolute bottom-0 left-1/4 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div ref={titleRef} className="reveal mb-14">
          <div className="flex items-center gap-3 mb-3">
            <span className="section-number">06 ——</span>
            <span className="section-number">Contact</span>
          </div>
          <h2 className="section-title">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="text-[#94a3b8] mt-2 max-w-xl">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14">

          {/* Info */}
          <div ref={leftRef} className="reveal space-y-6">
            <p className="text-[#94a3b8] leading-relaxed">
              I'm currently open to freelance work and full-time opportunities.
              Whether you have a question or just want to connect — feel free to reach out!
            </p>

            <div className="space-y-4">
              {CONTACT_INFO.map(({ label, value, href, type }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 glass-card rounded-xl p-4 hover:border-[#00d4ff40] hover:shadow-[0_0_20px_#00d4ff10] transition-all duration-300 group">
                  <div className="w-10 h-10 rounded-lg bg-[#00d4ff15] border border-[#00d4ff20] flex items-center justify-center text-[#00d4ff] flex-shrink-0 group-hover:bg-[#00d4ff25] group-hover:scale-110 transition-all duration-300">
                    <ContactIcon type={type} />
                  </div>
                  <div>
                    <p className="text-[#94a3b8] text-xs">{label}</p>
                    <p className="text-[#e2e8f0] text-sm font-medium group-hover:text-[#00d4ff] transition-colors duration-300">{value}</p>
                  </div>
                  <svg className="w-4 h-4 text-[#94a3b8] ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-4">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
              </span>
              <span className="text-[#94a3b8] text-sm">
                Available for work — <span className="text-green-400 font-medium">Open to opportunities</span>
              </span>
            </div>
          </div>

          {/* Form */}
          <div ref={rightRef} className="reveal">
            <form onSubmit={handleSubmit} className="gradient-border rounded-2xl">
              <div className="p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[#94a3b8] text-xs font-medium" htmlFor="name">Your Name</label>
                    <input id="name" name="name" type="text" value={form.name} onChange={handleChange} required
                      placeholder="Fikadu Diriba"
                      className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-4 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff15] transition-all duration-300" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[#94a3b8] text-xs font-medium" htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required
                      placeholder="hello@example.com"
                      className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-4 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff15] transition-all duration-300" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#94a3b8] text-xs font-medium" htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" type="text" value={form.subject} onChange={handleChange} required
                    placeholder="Project Collaboration"
                    className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-4 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff15] transition-all duration-300" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[#94a3b8] text-xs font-medium" htmlFor="message">Message</label>
                  <textarea id="message" name="message" value={form.message} onChange={handleChange} required rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-4 py-3 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] focus:shadow-[0_0_0_3px_#00d4ff15] transition-all duration-300 resize-none" />
                </div>

                {feedback && (
                  <div className={`rounded-xl px-4 py-3 text-sm font-medium ${
                    status === 'success'
                      ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                      : 'bg-red-500/10 border border-red-500/30 text-red-400'
                  }`}>
                    {feedback}
                  </div>
                )}

                <button type="submit" disabled={status === 'loading'}
                  className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-60 disabled:cursor-not-allowed">
                  {status === 'loading' ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
