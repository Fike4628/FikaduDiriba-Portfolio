import { useEffect, useState, useRef } from 'react';
import axios from 'axios';

const EMPTY = {
  title: '', description: '', tech: '',
  github: '', live: '', featured: false,
  color: '#00d4ff', image: '',
};

export default function ProjectsPage({ token }) {
  const [projects, setProjects] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [modal,    setModal]    = useState(null);
  const [form,     setForm]     = useState(EMPTY);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [saving,   setSaving]   = useState(false);
  const [msg,      setMsg]      = useState('');
  const fileInputRef = useRef(null);

  const headers = { Authorization: `Bearer ${token()}` };

  const load = () => {
    setLoading(true);
    axios.get('/api/admin/projects', { headers })
      .then(res => setProjects(res.data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setForm(EMPTY); setImageFile(null); setImagePreview('');
    setModal('add'); setMsg('');
  };
  const openEdit = (p) => {
    setForm({
      ...p,
      tech: Array.isArray(p.tech) ? p.tech.join(', ') : (p.tech || ''),
      featured: !!p.featured,
      image: p.image || '',
    });
    setImageFile(null);
    setImagePreview(p.image || '');
    setModal('edit'); setMsg('');
  };
  const closeModal = () => {
    setModal(null); setForm(EMPTY);
    setImageFile(null); setImagePreview('');
  };

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setForm(f => ({ ...f, image: '' }));
  };

  const save = async () => {
    if (!form.title || !form.description) {
      setMsg('Title and description are required.'); return;
    }
    setSaving(true); setMsg('');
    try {
      // Use FormData to support file upload
      const fd = new FormData();
      fd.append('title',       form.title);
      fd.append('description', form.description);
      fd.append('tech',        form.tech);
      fd.append('github',      form.github || '');
      fd.append('live',        form.live   || '');
      fd.append('featured',    form.featured ? 'true' : 'false');
      fd.append('color',       form.color  || '#00d4ff');
      if (imageFile) {
        fd.append('image', imageFile);
      } else if (form.image) {
        fd.append('image', form.image);
      }

      const cfg = { headers: { ...headers, 'Content-Type': 'multipart/form-data' } };

      if (modal === 'add') {
        await axios.post('/api/admin/projects', fd, cfg);
      } else {
        await axios.put(`/api/admin/projects/${form.id}`, fd, cfg);
      }
      setMsg('✅ Saved successfully!');
      load();
      setTimeout(closeModal, 800);
    } catch (err) {
      setMsg('❌ ' + (err.response?.data?.message || 'Save failed'));
    } finally {
      setSaving(false);
    }
  };

  const del = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    await axios.delete(`/api/admin/projects/${id}`, { headers });
    setProjects(p => p.filter(x => x.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-white font-bold text-lg">Projects</h2>
          <p className="text-[#94a3b8] text-sm">{projects.length} projects in database</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Project
        </button>
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <svg className="w-6 h-6 animate-spin text-[#00d4ff]" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 text-[#94a3b8] text-sm">No projects yet. Add your first one!</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#ffffff08] text-left">
                  <th className="px-4 py-3 text-[#94a3b8] font-medium text-xs uppercase tracking-wider">Project</th>
                  <th className="px-4 py-3 text-[#94a3b8] font-medium text-xs uppercase tracking-wider hidden md:table-cell">Tech</th>
                  <th className="px-4 py-3 text-[#94a3b8] font-medium text-xs uppercase tracking-wider">Featured</th>
                  <th className="px-4 py-3 text-[#94a3b8] font-medium text-xs uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ffffff05]">
                {projects.map(p => (
                  <tr key={p.id} className="hover:bg-[#ffffff04] transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {/* Thumbnail */}
                        <div className="w-12 h-9 rounded-lg overflow-hidden flex-shrink-0 border border-[#ffffff10]"
                          style={{ background: `${p.color}20` }}>
                          {p.image ? (
                            <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-lg">🚀</div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-white font-medium truncate max-w-[160px]">{p.title}</p>
                          <p className="text-[#94a3b8] text-xs truncate max-w-[160px]">{p.description?.slice(0, 50)}...</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {(Array.isArray(p.tech) ? p.tech : []).slice(0, 3).map(t => (
                          <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-[#00d4ff10] text-[#00d4ff] border border-[#00d4ff20]">{t}</span>
                        ))}
                        {(Array.isArray(p.tech) ? p.tech : []).length > 3 && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ffffff10] text-[#94a3b8]">+{p.tech.length - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full ${p.featured ? 'bg-yellow-400/15 text-yellow-400 border border-yellow-400/25' : 'bg-[#ffffff08] text-[#94a3b8]'}`}>
                        {p.featured ? '⭐ Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(p)}
                          className="px-2.5 py-1.5 rounded-lg bg-[#00d4ff10] text-[#00d4ff] text-xs hover:bg-[#00d4ff20] transition-colors">
                          Edit
                        </button>
                        <button onClick={() => del(p.id, p.title)}
                          className="px-2.5 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-xs hover:bg-red-500/20 transition-colors">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative w-full max-w-lg glass-card rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
            style={{ border: '1px solid rgba(0,212,255,0.2)' }}>

            <div className="flex items-center justify-between px-6 py-4 border-b border-[#ffffff08]">
              <h3 className="text-white font-bold">{modal === 'add' ? 'Add New Project' : 'Edit Project'}</h3>
              <button onClick={closeModal} className="text-[#94a3b8] hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto flex-1 px-6 py-4 space-y-4">

              {/* Image upload */}
              <div className="space-y-1.5">
                <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">Project Image</label>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="relative w-full h-40 rounded-xl border-2 border-dashed border-[#ffffff15] hover:border-[#00d4ff40] transition-colors cursor-pointer overflow-hidden flex items-center justify-center group"
                  style={{ background: '#0a1628' }}
                >
                  {imagePreview ? (
                    <>
                      <img src={imagePreview} alt="preview" className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="text-white text-sm font-medium">Click to change</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-center space-y-2 pointer-events-none">
                      <svg className="w-8 h-8 text-[#94a3b8] mx-auto" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                        <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                      </svg>
                      <p className="text-[#94a3b8] text-sm">Click to upload image</p>
                      <p className="text-[#64748b] text-xs">PNG, JPG up to 5MB</p>
                    </div>
                  )}
                </div>
                <input ref={fileInputRef} type="file" accept="image/*"
                  onChange={handleImageChange} className="hidden" />
                {/* OR paste URL */}
                <input name="image" type="text" value={imageFile ? '' : form.image}
                  onChange={handleChange} placeholder="Or paste image URL: /projects/myimage.png"
                  disabled={!!imageFile}
                  className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-3 py-2 text-[#e2e8f0] text-xs placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] transition-all disabled:opacity-40" />
              </div>

              {/* Title */}
              <div className="space-y-1">
                <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">Title *</label>
                <input name="title" type="text" value={form.title} onChange={handleChange}
                  placeholder="My Awesome Project"
                  className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-3 py-2.5 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] transition-all" />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">Description *</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                  placeholder="Project description..."
                  className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-3 py-2.5 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] transition-all resize-none" />
              </div>

              {/* Tech */}
              <div className="space-y-1">
                <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">
                  Tech Stack <span className="normal-case text-[#64748b]">(comma separated)</span>
                </label>
                <input name="tech" type="text" value={form.tech} onChange={handleChange}
                  placeholder="React, Node.js, MySQL"
                  className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-3 py-2.5 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] transition-all" />
              </div>

              {/* GitHub + Live */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">GitHub URL</label>
                  <input name="github" type="text" value={form.github} onChange={handleChange}
                    placeholder="https://github.com/..."
                    className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-3 py-2.5 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] transition-all" />
                </div>
                <div className="space-y-1">
                  <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">Live URL</label>
                  <input name="live" type="text" value={form.live} onChange={handleChange}
                    placeholder="https://..."
                    className="w-full bg-[#0a1628] border border-[#ffffff10] rounded-xl px-3 py-2.5 text-[#e2e8f0] text-sm placeholder-[#4a5568] focus:outline-none focus:border-[#00d4ff40] transition-all" />
                </div>
              </div>

              {/* Color */}
              <div className="space-y-1">
                <label className="text-[#94a3b8] text-xs font-medium uppercase tracking-wider">Accent Color</label>
                <div className="flex items-center gap-3">
                  <input name="color" type="color" value={form.color} onChange={handleChange}
                    className="w-10 h-10 rounded-lg border border-[#ffffff10] p-1 cursor-pointer bg-[#0a1628]" />
                  <span className="text-[#94a3b8] text-sm font-mono">{form.color}</span>
                </div>
              </div>

              {/* Featured */}
              <label className="flex items-center gap-3 cursor-pointer">
                <input name="featured" type="checkbox" checked={form.featured} onChange={handleChange}
                  className="w-4 h-4 rounded accent-[#00d4ff]" />
                <span className="text-[#e2e8f0] text-sm">Mark as Featured Project</span>
              </label>

              {msg && (
                <div className={`rounded-xl px-4 py-3 text-sm font-medium ${msg.startsWith('✅') ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}>
                  {msg}
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#ffffff08] flex gap-3">
              <button onClick={closeModal} className="btn-secondary flex-1 py-2.5 text-sm">Cancel</button>
              <button onClick={save} disabled={saving}
                className="btn-primary flex-1 py-2.5 text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                {saving
                  ? <><svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Saving...</>
                  : 'Save Project'
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
