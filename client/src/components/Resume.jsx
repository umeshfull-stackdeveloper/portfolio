import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, X, GraduationCap, Award, Code, Briefcase, FolderGit2, Mail, Phone, MapPin } from 'lucide-react';
import {
  PROFILE,
  VERIFIED_STATS,
  INTERNSHIPS,
  EDUCATION_HISTORY,
  CERTIFICATIONS,
  RESUME_HIGHLIGHT_PROJECTS,
} from '../data/portfolioData';

const Resume = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  useEffect(() => {
    if (!isPreviewOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsPreviewOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPreviewOpen]);

  const uniqueIssuers = Array.from(new Set(CERTIFICATIONS.map((c) => c.issuer))).join(', ');

  const stats = [
    { label: 'B.Tech Specialization', value: 'CSE (Cyber Security)', desc: 'Security-first software design' },
    { label: 'Academic Standing', value: `${PROFILE.cgpa} CGPA`, desc: 'Active engineering curriculum' },
    { label: 'DSA & Coding Practice', value: `${VERIFIED_STATS.codingProblemsSolved}+ Solved`, desc: 'LeetCode & HackerRank' },
    { label: 'Certifications', value: `${VERIFIED_STATS.certificationsEarned} Listed`, desc: uniqueIssuers },
  ];

  return (
    <section id="resume" style={{ backgroundColor: 'var(--bg-secondary)', transition: 'background-color var(--transition-normal)' }}>
      <div className="blob-shape blob-2" style={{ top: '20%', left: '-5%' }} />

      <div className="container">
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Curriculum Vitae</span>
        </div>

        <h2 className="section-title">Resume &amp; Qualifications</h2>
        <p className="section-subtitle">
          Preview my full technical resume—including education, skills, internships, projects, certifications, and contact info—or download the PDF copy.
        </p>

        <div className="grid-2" style={{ marginTop: '2.5rem', alignItems: 'center', gap: '3rem' }}>
          {/* Left Column: Summary Stats & Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Summary of Qualifications
            </h3>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              Combining {PROFILE.degreeShort} academics with hands-on Java Full Stack and MERN development across {VERIFIED_STATS.internshipsCompleted} internships and {VERIFIED_STATS.projectsCompleted}+ completed projects.
            </p>

            <div className="resume-stats-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
              marginTop: '0.25rem',
            }}>
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="card"
                  style={{
                    padding: '1.15rem 1.35rem',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    {stat.label}
                  </span>
                  <div style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--text-primary)', margin: '4px 0' }}>
                    {stat.value}
                  </div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {stat.desc}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(true)}
                className="btn btn-gradient"
                style={{ flex: 1, minWidth: '200px' }}
              >
                <Eye size={18} /> Preview Full Resume
              </button>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn btn-outline"
                style={{ flex: 1, minWidth: '200px' }}
              >
                <Download size={18} /> Download PDF
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Resume Sheet Preview Card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <motion.div
              whileHover={{ scale: 1.015 }}
              onClick={() => setIsPreviewOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsPreviewOpen(true);
                }
              }}
              aria-label="Open full digital resume preview"
              className="card"
              style={{
                width: '100%',
                maxWidth: '460px',
                borderRadius: '22px',
                border: '1px solid rgba(var(--accent-rgb), 0.28)',
                boxShadow: 'var(--card-shadow)',
                backgroundColor: 'var(--bg-secondary)',
                padding: '1.85rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                cursor: 'pointer',
              }}
            >
              {/* Header */}
              <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '0.85rem' }}>
                <h4 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>{PROFILE.name}</h4>
                <span style={{ fontSize: '0.84rem', color: 'var(--accent)', fontWeight: 700, display: 'block' }}>
                  {PROFILE.title} • {PROFILE.specialization}
                </span>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>
                  {PROFILE.email} • {PROFILE.phone} • {PROFILE.state}
                </span>
              </div>

              {/* Education */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <h5 style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <GraduationCap size={14} /> Education
                </h5>
                <p style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{PROFILE.college}</p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>{PROFILE.degreeShort} • CGPA {PROFILE.cgpa}</p>
              </div>

              {/* Technical Skills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <h5 style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Code size={14} /> Technical Skills
                </h5>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45, margin: 0 }}>
                  Java, Spring Boot, React.js, Node.js, Express.js, JDBC, MySQL, MongoDB, Git, Postman, Secure Coding
                </p>
              </div>

              {/* Internships */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <h5 style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Briefcase size={14} /> Internship Experience
                </h5>
                {INTERNSHIPS.map((item) => (
                  <p key={item.company} style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    • {item.role} — {item.company}
                  </p>
                ))}
              </div>

              {/* Projects */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <h5 style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FolderGit2 size={14} /> Featured Projects
                </h5>
                {RESUME_HIGHLIGHT_PROJECTS.slice(0, 3).map((proj) => (
                  <p key={proj.name} style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    • {proj.name} ({proj.stack})
                  </p>
                ))}
              </div>

              {/* Certifications */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', borderTop: '1px dashed var(--border-color)', paddingTop: '0.65rem' }}>
                <h5 style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Award size={14} /> Certifications ({CERTIFICATIONS.length})
                </h5>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {Array.from(new Set(CERTIFICATIONS.map((c) => c.issuer))).join(' • ')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full Digital Resume Preview Modal */}
      <AnimatePresence>
        {isPreviewOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(3, 7, 18, 0.86)',
              backdropFilter: 'blur(10px)',
              zIndex: 999999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
            onClick={() => setIsPreviewOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '880px',
                maxHeight: '90vh',
                backgroundColor: '#070b14',
                borderRadius: '24px',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {/* Modal Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1.25rem 1.75rem',
                borderBottom: '1px solid rgba(56, 189, 248, 0.12)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Eye size={20} style={{ color: '#38bdf8' }} />
                  <span id="resume-modal-title" style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
                    Digital Resume Preview
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close resume preview"
                  onClick={() => setIsPreviewOpen(false)}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    color: '#ffffff',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div style={{
                padding: '2rem',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                color: '#e2e8f0',
                fontSize: '0.92rem',
                lineHeight: 1.6,
              }}>
                {/* Header & Contact Info */}
                <div style={{ borderBottom: '2px solid rgba(56, 189, 248, 0.25)', paddingBottom: '1.25rem' }}>
                  <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>{PROFILE.name}</h3>
                  <p style={{ fontSize: '1rem', color: '#38bdf8', fontWeight: 600, marginTop: '2px' }}>
                    {PROFILE.title} | {PROFILE.degreeShort}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.82rem', color: '#cbd5e1', marginTop: '0.75rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Mail size={14} style={{ color: '#38bdf8' }} /> {PROFILE.email}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Phone size={14} style={{ color: '#38bdf8' }} /> {PROFILE.phone}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <MapPin size={14} style={{ color: '#38bdf8' }} /> {PROFILE.location}
                    </span>
                    <span>GitHub: github.com/umeshfull-stackdeveloper</span>
                    <span>LinkedIn: linkedin.com/in/umesh-dunna-cybersecurity</span>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '4px', marginBottom: '0.75rem' }}>
                    Education
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    {EDUCATION_HISTORY.map((edu) => (
                      <div key={edu.degree}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', fontWeight: 700, color: '#ffffff' }}>
                          <span>{edu.degree}</span>
                          <span>{edu.period}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', color: '#94a3b8', fontSize: '0.85rem' }}>
                          <span>{edu.institution}</span>
                          <span>{edu.gradeLabel}: {edu.gradeValue}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Skills */}
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '4px', marginBottom: '0.75rem' }}>
                    Technical Skills
                  </h4>
                  <div className="resume-modal-skills" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem 1.25rem', fontSize: '0.86rem' }}>
                    <p style={{ margin: 0 }}><strong>Frontend:</strong> HTML5, CSS3, JavaScript, React.js, Responsive UI Design</p>
                    <p style={{ margin: 0 }}><strong>Backend:</strong> Java, Spring Boot, Node.js, Express.js, REST APIs, JDBC</p>
                    <p style={{ margin: 0 }}><strong>Database:</strong> MySQL, MongoDB, Database Design</p>
                    <p style={{ margin: 0 }}><strong>Tools &amp; Deployment:</strong> Git &amp; GitHub, Postman, VS Code, Eclipse IDE, Vercel, Render</p>
                    <p style={{ margin: 0, gridColumn: '1 / -1' }}><strong>Cyber Security Knowledge:</strong> Secure Coding (SQLi/XSS/CSRF awareness), OWASP Top 10, JWT/BCrypt/RBAC concepts, HTTPS/CORS/HTTP Headers, Network Security &amp; SAST/DAST fundamentals</p>
                  </div>
                </div>

                {/* Internship Experience */}
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '4px', marginBottom: '0.75rem' }}>
                    Internship Experience
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {INTERNSHIPS.map((exp) => (
                      <div key={`${exp.company}-${exp.role}`}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', fontWeight: 700, color: '#ffffff' }}>
                          <span>{exp.role} — {exp.company}</span>
                          <span>{exp.dates} ({exp.duration})</span>
                        </div>
                        <p style={{ color: '#cbd5e1', fontSize: '0.84rem', marginTop: '4px', marginBottom: 0 }}>
                          {exp.achievement} Technologies: {exp.technologies.join(', ')}.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects */}
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '4px', marginBottom: '0.75rem' }}>
                    Key Projects
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {RESUME_HIGHLIGHT_PROJECTS.map((proj) => (
                      <div key={proj.name}>
                        <div style={{ fontWeight: 700, color: '#ffffff' }}>
                          {proj.name} <span style={{ color: '#38bdf8', fontWeight: 500, fontSize: '0.82rem' }}>({proj.stack})</span>
                        </div>
                        <p style={{ color: '#cbd5e1', fontSize: '0.84rem', margin: '2px 0 0' }}>{proj.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '4px', marginBottom: '0.75rem' }}>
                    Certifications
                  </h4>
                  <ul style={{ paddingLeft: '1.25rem', fontSize: '0.85rem', color: '#cbd5e1', display: 'flex', flexDirection: 'column', gap: '4px', margin: 0 }}>
                    {CERTIFICATIONS.map((c) => {
                      const details = [c.issueDate, c.credentialId ? `ID: ${c.credentialId}` : ''].filter(Boolean).join(', ');
                      return (
                        <li key={c.id}>
                          <strong>{c.title}</strong> — {c.issuer}
                          {details ? ` (${details})` : ''}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Modal Footer */}
              <div style={{
                display: 'flex',
                gap: '1rem',
                flexWrap: 'wrap',
                padding: '1.25rem 1.75rem',
                borderTop: '1px solid rgba(56, 189, 248, 0.12)',
                backgroundColor: 'rgba(0, 0, 0, 0.25)',
              }}>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="btn btn-gradient"
                  style={{ flex: 1 }}
                >
                  <Download size={16} /> Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  className="btn btn-outline"
                  style={{ flex: 1, color: '#f8fafc', borderColor: 'rgba(255,255,255,0.2)' }}
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 640px) {
          .resume-stats-grid,
          .resume-modal-skills {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Resume;
