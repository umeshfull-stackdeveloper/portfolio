import { useState, useEffect, useCallback } from 'react';
import { Plus, Edit2, Trash2, Key, Check, AlertCircle, X, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [projects, setProjects] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  // Status feedback states
  const [authError, setAuthError] = useState('');
  const [status, setStatus] = useState({ success: null, message: '' });

  // Form states for Create/Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    technologies: '',
    githubLink: '',
    liveLink: '',
    featured: false
  });

  const [formErrors, setFormErrors] = useState({});

  // Fetch all projects for admin grid
  const fetchAdminProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/projects`);
      const json = await res.json();
      if (json.success) {
        setProjects(json.data);
      }
    } catch (err) {
      console.error('Error fetching admin projects:', err);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    if (isAuthenticated) {
      const timer = setTimeout(() => {
        fetchAdminProjects();
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, fetchAdminProjects]);

  // Auth Handler
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!password) {
      setAuthError('Please enter the administrator password.');
      return;
    }

    setAuthLoading(true);
    setAuthError('');

    try {
      const res = await fetch(`${API_URL}/api/admin/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          password: password.trim()
        })
      });

      const json = await res.json();

      if (res.ok && json.success) {
        setIsAuthenticated(true);
        setAuthError('');
      } else {
        setAuthError(json.message || 'Invalid administrator password.');
      }

    } catch (err) {
      console.log("LOGIN ERROR:", err);
      setAuthError(err.message || "Something went wrong");
    } finally {
      setAuthLoading(false);
    }
  };

  // Form Field Validation
  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) errors.title = 'Title is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!formData.image.trim()) errors.image = 'Image URL is required';
    if (!formData.technologies.trim()) errors.technologies = 'Technologies are required (comma separated)';
    return errors;
  };

  // Open Form for Adding
  const handleAddOpen = () => {
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      image: '',
      technologies: '',
      githubLink: '',
      liveLink: '',
      featured: false
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  // Open Form for Editing
  const handleEditOpen = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      description: project.description,
      image: project.image,
      technologies: (
        project.technologies ||
        project.techStack ||
        []
      ).join(', '),
      githubLink: project.githubLink || '',
      liveLink: project.liveLink || '',
      featured: project.featured || false
    });
    setFormErrors({});
    setIsFormOpen(true);
  };

  // Handle Form Inputs
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  // Save / Update Project Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setActionLoading(true);

    try {
      const techsArray = formData.technologies
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const payload = {
        ...formData,
        technologies: techsArray
      };

      let url = `${API_URL}/api/projects`;
      let method = 'POST';

      if (editingId) {
        url = `${API_URL}/api/projects/${editingId}`;
        method = 'PUT';
      }

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'X-Admin-Password': password
        },
        body: JSON.stringify(payload)
      });

      const json = await res.json();

      if (res.ok && json.success) {
        setStatus({
          success: true,
          message: editingId
            ? 'Project updated successfully!'
            : 'Project created successfully!'
        });

        setIsFormOpen(false);
        fetchAdminProjects();
      } else {
        throw new Error(json.message || 'Request failed');
      }

    } catch (err) {
      setStatus({ success: false, message: err.message });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) {
      console.log("Delete blocked: invalid id", id);
      return;
    }

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this project?'
    );

    if (!confirmDelete) return;

    setActionLoading(true);
    setStatus({ success: null, message: '' });

    try {
      const res = await fetch(
        `${API_URL}/api/projects/${id}`,
        {
          method: 'DELETE',
          headers: {
            'X-Admin-Password': password
          }
        }
      );

      const json = await res.json();

      if (res.ok && json.success) {
        setStatus({
          success: true,
          message: 'Project deleted successfully!'
        });

        fetchAdminProjects();
      } else {
        throw new Error(json.message || 'Delete failed');
      }

    } catch (err) {
      setStatus({
        success: false,
        message: err.message
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword('');
    setProjects([]);
    setStatus({ success: null, message: '' });
    setAuthError('');
  };

  return (
    <section id="admin" style={{ backgroundColor: 'var(--bg-tertiary)', transition: 'background-color var(--transition-normal)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: 0, paddingBottom: '0.5rem' }}>
              Admin Control Panel
            </h2>
            <p style={{ color: 'var(--text-secondary)' }}>Configure, add, edit, and delete projects in the MongoDB database.</p>
          </div>

          {isAuthenticated && (
            <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem', borderRadius: '12px' }}>
              Logout Session
            </button>
          )}
        </div>

        {/* Auth Checkpoint */}
        {!isAuthenticated ? (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="card glass"
              style={{ width: '100%', maxWidth: '440px', padding: '2.5rem', border: '1px solid var(--border-color)' }}
            >
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(var(--accent-rgb), 0.08)',
                  color: 'var(--accent)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                  border: '1px solid rgba(var(--accent-rgb), 0.15)'
                }}>
                  <Shield size={30} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>Access Control</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Please enter the dashboard access key.
                </p>
              </div>

              {authError && (
                <div className="alert alert-error" style={{ fontSize: '0.85rem', padding: '0.85rem 1.25rem', marginBottom: '1.5rem' }}>
                  <AlertCircle size={16} />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <input
                    type="password"
                    id="admin-pass"
                    autoComplete="current-password"
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder=" "
                  />
                  <label className="floating-label" htmlFor="admin-pass">Access Code</label>
                  <Key size={16} style={{ position: 'absolute', right: '12px', top: '1.15rem', color: 'var(--text-muted)' }} />
                </div>

                <button type="submit" className="btn btn-gradient" style={{ width: '100%', padding: '0.85rem' }} disabled={authLoading}>
                  {authLoading ? (
                    <>
                      <span className="spinner"></span> Verifying Key...
                    </>
                  ) : (
                    'Unlock Control Panel'
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        ) : (
          /* Logged In Dashboard View */
          <div>
            <AnimatePresence>
              {status.message && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`alert ${status.success ? 'alert-success' : 'alert-error'}`}
                  style={{ marginBottom: '2rem' }}
                >
                  {status.success ? <Check size={20} /> : <AlertCircle size={20} />}
                  <span>{status.message}</span>
                  <X size={18} style={{ marginLeft: 'auto', cursor: 'pointer' }} onClick={() => setStatus({ success: null, message: '' })} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Dashboard Header Bar */}
            <div className="card" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1.25rem 2rem',
              borderRadius: '16px',
              border: '1px solid var(--border-color)',
              marginBottom: '2.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
              backgroundColor: 'var(--bg-secondary)'
            }}>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                MongoDB Listings: <span style={{ color: 'var(--accent)' }}>{projects.length} Entries</span>
              </span>

              <button onClick={handleAddOpen} className="btn btn-gradient" style={{ padding: '0.6rem 1.5rem', fontSize: '0.88rem', borderRadius: '12px' }}>
                <Plus size={16} /> Create New Project
              </button>
            </div>

            {/* Project Entry Form Modal/Overlay */}
            <AnimatePresence>
              {isFormOpen && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  width: '100vw',
                  height: '100vh',
                  backgroundColor: 'rgba(3, 7, 18, 0.75)',
                  backdropFilter: 'blur(12px)',
                  zIndex: 2000,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: '1.5rem'
                }}
                onClick={() => setIsFormOpen(false)}
                >
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 30 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 30 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="card glass"
                    style={{
                      width: '100%',
                      maxWidth: '650px',
                      maxHeight: '90vh',
                      overflowY: 'auto',
                      position: 'relative',
                      backgroundColor: 'var(--bg-secondary)',
                      padding: '2.5rem',
                      border: '1px solid var(--border-color)',
                      boxShadow: '0 25px 60px -15px rgba(0,0,0,0.6)'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Close trigger */}
                    <button
                      onClick={() => setIsFormOpen(false)}
                      style={{
                        position: 'absolute',
                        top: '1.25rem',
                        right: '1.25rem',
                        background: 'rgba(0,0,0,0.2)',
                        border: 'none',
                        cursor: 'pointer',
                        color: 'var(--text-secondary)',
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <X size={18} />
                    </button>

                    <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>
                      {editingId ? 'Edit Project Entry' : 'Create Project Entry'}
                    </h3>

                    <form onSubmit={handleSubmit}>
                      {/* Title */}
                      <div className="form-group">
                        <input
                          type="text"
                          id="p-title"
                          name="title"
                          className={`form-input ${formErrors.title ? 'error' : ''}`}
                          value={formData.title}
                          onChange={handleInputChange}
                          placeholder=" "
                        />
                        <label className="floating-label" htmlFor="p-title">Project Title</label>
                        {formErrors.title && <div className="form-error-msg"><AlertCircle size={12} /> {formErrors.title}</div>}
                      </div>

                      {/* Description */}
                      <div className="form-group">
                        <textarea
                          id="p-desc"
                          name="description"
                          className={`form-input ${formErrors.description ? 'error' : ''}`}
                          value={formData.description}
                          onChange={handleInputChange}
                          placeholder=" "
                          rows="4"
                          style={{ minHeight: '80px', resize: 'vertical' }}
                        ></textarea>
                        <label className="floating-label" htmlFor="p-desc">Detailed Description</label>
                        {formErrors.description && <div className="form-error-msg"><AlertCircle size={12} /> {formErrors.description}</div>}
                      </div>

                      {/* Image */}
                      <div className="form-group">
                        <input
                          type="text"
                          id="p-image"
                          name="image"
                          className={`form-input ${formErrors.image ? 'error' : ''}`}
                          value={formData.image}
                          onChange={handleInputChange}
                          placeholder=" "
                        />
                        <label className="floating-label" htmlFor="p-image">Main Image URL</label>
                        {formErrors.image && <div className="form-error-msg"><AlertCircle size={12} /> {formErrors.image}</div>}
                      </div>

                      {/* Tech stack */}
                      <div className="form-group">
                        <input
                          type="text"
                          id="p-tech"
                          name="technologies"
                          className={`form-input ${formErrors.technologies ? 'error' : ''}`}
                          value={formData.technologies}
                          onChange={handleInputChange}
                          placeholder=" "
                        />
                        <label className="floating-label" htmlFor="p-tech">Technologies (comma separated stack)</label>
                        {formErrors.technologies && <div className="form-error-msg"><AlertCircle size={12} /> {formErrors.technologies}</div>}
                      </div>

                      {/* Links grid */}
                      <div className="grid-2" style={{ gap: '1rem', gridTemplateColumns: '1fr 1fr', marginBottom: '1.5rem' }}>
                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <input
                            type="text"
                            id="p-git"
                            name="githubLink"
                            className="form-input"
                            value={formData.githubLink}
                            onChange={handleInputChange}
                            placeholder=" "
                          />
                          <label className="floating-label" htmlFor="p-git">GitHub Repository Link</label>
                        </div>

                        <div className="form-group" style={{ marginBottom: 0 }}>
                          <input
                            type="text"
                            id="p-live"
                            name="liveLink"
                            className="form-input"
                            value={formData.liveLink}
                            onChange={handleInputChange}
                            placeholder=" "
                          />
                          <label className="floating-label" htmlFor="p-live">Live Demo Link</label>
                        </div>
                      </div>

                      {/* Featured Checkbox */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem', padding: '0 4px' }}>
                        <input
                          type="checkbox"
                          id="p-feat"
                          name="featured"
                          checked={formData.featured}
                          onChange={handleInputChange}
                          style={{
                            width: '18px',
                            height: '18px',
                            cursor: 'pointer',
                            accentColor: 'var(--accent)'
                          }}
                        />
                        <label htmlFor="p-feat" style={{ fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                          Feature this project on the homepage spotlight
                        </label>
                      </div>

                      {/* Submit Actions */}
                      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                        <button type="button" onClick={() => setIsFormOpen(false)} className="btn btn-outline" style={{ padding: '0.65rem 1.5rem', borderRadius: '12px' }}>
                          Cancel
                        </button>

                        <button type="submit" className="btn btn-gradient" style={{ padding: '0.65rem 1.5rem', borderRadius: '12px' }} disabled={actionLoading}>
                          {actionLoading ? (
                            <>
                              <span className="spinner"></span> Saving...
                            </>
                          ) : (
                            'Save Listings'
                          )}
                        </button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Admin Project Grid Table */}
            {loading ? (
              <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                <span className="spinner" style={{ borderLeftColor: 'var(--accent)' }}></span> Loading database projects...
              </div>
            ) : projects.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
                <h3>No projects uploaded to database yet.</h3>
                <p style={{ marginTop: '0.5rem' }}>Click "Create New Project" above to add entries.</p>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass"
                style={{
                  borderRadius: '20px',
                  border: '1px solid var(--border-color)',
                  overflow: 'hidden',
                  boxShadow: 'var(--glass-shadow)'
                }}
              >
                <div style={{ overflowX: 'auto' }}>
                  <table style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    textAlign: 'left',
                    fontSize: '0.95rem'
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
                        <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>Visual</th>
                        <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>Title</th>
                        <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>Technologies</th>
                        <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>Featured</th>
                        <th style={{ padding: '1.25rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)', textAlign: 'right' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.map((project) => (
                        <tr
                          key={project._id}
                          style={{
                            borderBottom: '1px solid var(--border-color)',
                            transition: 'background-color var(--transition-fast)'
                          }}
                          className="admin-table-row"
                        >
                          <td style={{ padding: '0.85rem 1.5rem' }}>
                            <img
                              src={project.image}
                              alt={project.title}
                              style={{ width: '56px', height: '40px', objectFit: 'cover', borderRadius: '6px', border: '1px solid var(--border-color)' }}
                            />
                          </td>
                          <td style={{ padding: '0.85rem 1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{project.title}</td>
                          <td style={{ padding: '0.85rem 1.5rem' }}>
                            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                              {project.technologies.slice(0, 3).map((tech, i) => (
                                <span key={i} style={{
                                  fontSize: '0.72rem',
                                  backgroundColor: 'var(--bg-tertiary)',
                                  border: '1px solid var(--border-color)',
                                  padding: '0.1rem 0.4rem',
                                  borderRadius: '4px',
                                  color: 'var(--text-secondary)'
                                }}>
                                  {tech}
                                </span>
                              ))}
                              {project.technologies.length > 3 && (
                                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', alignSelf: 'center', paddingLeft: '2px' }}>
                                  +{project.technologies.length - 3} more
                                </span>
                              )}
                            </div>
                          </td>
                          <td style={{ padding: '0.85rem 1.5rem' }}>
                            {project.featured ? (
                              <span style={{
                                color: '#10b981',
                                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                                border: '1px solid rgba(16, 185, 129, 0.15)',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                padding: '0.2rem 0.5rem',
                                borderRadius: '6px'
                              }}>
                                Featured Spotlight
                              </span>
                            ) : (
                              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Standard Card</span>
                            )}
                          </td>
                          <td style={{ padding: '0.85rem 1.5rem', textAlign: 'right' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                              <button
                                onClick={() => handleEditOpen(project)}
                                style={{
                                  border: '1px solid var(--border-color)',
                                  background: 'var(--bg-secondary)',
                                  cursor: 'pointer',
                                  color: 'var(--text-secondary)',
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '8px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'all 0.2s'
                                }}
                                className="admin-action-btn"
                                title="Edit Project Details"
                              >
                                <Edit2 size={14} />
                              </button>

                              <button
                                onClick={() => handleDelete(project._id)}
                                style={{
                                  border: '1px solid rgba(239, 68, 68, 0.15)',
                                  background: 'rgba(239, 68, 68, 0.05)',
                                  cursor: 'pointer',
                                  color: 'var(--error)',
                                  width: '32px',
                                  height: '32px',
                                  borderRadius: '8px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  transition: 'all 0.2s'
                                }}
                                className="admin-action-btn delete"
                                title="Remove Project Listing"
                                disabled={actionLoading}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
            
            <style>{`
              .admin-table-row:hover {
                background-color: rgba(var(--accent-rgb), 0.02);
              }
              .admin-action-btn:hover {
                border-color: var(--accent) !important;
                color: var(--accent) !important;
                background-color: rgba(var(--accent-rgb), 0.05) !important;
              }
              .admin-action-btn.delete:hover {
                border-color: var(--error) !important;
                color: #ffffff !important;
                background-color: var(--error) !important;
              }
            `}</style>
          </div>
        )}
      </div>
    </section>
  );
};

export default Admin;
