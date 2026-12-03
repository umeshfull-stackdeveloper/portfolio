import {
  GraduationCap,
  Calendar,
  Compass,
  User,
  Shield,
  Code2,
  Database,
  Layers,
  MapPin,
  Award,
  Target,
  Building2,
  BookOpen,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE, EDUCATION_HISTORY } from '../data/portfolioData';

const COMPETENCY_GROUPS = [
  {
    title: 'Full Stack Engineering',
    icon: <Code2 size={18} />,
    skills: ['Java Full Stack', 'Spring Boot', 'React.js', 'Node.js', 'Express.js', 'JavaScript (ES6+)'],
  },
  {
    title: 'APIs & Database Systems',
    icon: <Database size={18} />,
    skills: ['REST API Development', 'MySQL', 'MongoDB', 'JDBC', 'Schema Design', 'Postman Testing'],
  },
  {
    title: 'Cyber Security & DSA',
    icon: <Shield size={18} />,
    skills: ['Secure Coding', 'OWASP Top 10', 'JWT & RBAC Concepts', 'Data Structures & Algorithms', 'Problem Solving', 'Git & GitHub'],
  },
];

const getEducationIcon = (index) => {
  if (index === 0) return <GraduationCap size={20} />;
  if (index === 1) return <BookOpen size={20} />;
  return <Award size={20} />;
};

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: 'easeOut' } },
  };

  return (
    <section id="about" className="about-section">
      <div className="about-cyber-grid" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">
            <span className="about-pulse-dot" />
            Developer Profile &amp; Academic Background
          </span>
        </div>

        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Engineering secure, maintainable web applications by pairing Java Full Stack architecture with Cyber Security fundamentals.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8% 0px' }}
        >
          {/* Top Dual Grid: Profile Summary + Career Narrative */}
          <div className="about-top-grid">
            {/* Profile Card */}
            <motion.div variants={itemVariants} className="about-profile-card">
              <div className="about-profile-top">
                <div className="about-avatar-wrapper">
                  <div className="about-avatar-ring" />
                  <div className="about-avatar-fallback" aria-hidden="true">
                    <User size={36} />
                  </div>
                  <span className="about-avatar-status" title="Open to Internships & Entry-Level Roles" />
                </div>

                <div className="about-profile-titles">
                  <h3 className="about-profile-name">{PROFILE.name}</h3>
                  <span className="about-profile-role">
                    <Layers size={15} />
                    {PROFILE.title} • {PROFILE.specialization}
                  </span>
                </div>
              </div>

              <div className="about-profile-info-grid">
                <div className="about-info-row">
                  <div className="about-info-icon-box" aria-hidden="true">
                    <GraduationCap size={15} />
                  </div>
                  <div>
                    <span className="about-info-label">Education:</span>
                    <span>{PROFILE.degreeShort}</span>
                  </div>
                </div>

                <div className="about-info-row">
                  <div className="about-info-icon-box" aria-hidden="true">
                    <Award size={15} />
                  </div>
                  <div>
                    <span className="about-info-label">Institute:</span>
                    <span>{PROFILE.college}</span>
                  </div>
                </div>

                <div className="about-info-row">
                  <div className="about-info-icon-box" aria-hidden="true">
                    <MapPin size={15} />
                  </div>
                  <div>
                    <span className="about-info-label">Location:</span>
                    <span>{PROFILE.state}</span>
                  </div>
                </div>

                <div className="about-info-row">
                  <div className="about-info-icon-box" aria-hidden="true">
                    <Target size={15} />
                  </div>
                  <div>
                    <span className="about-info-label">Goal:</span>
                    <span>Java Full Stack Internships &amp; Entry-Level Software Developer Roles</span>
                  </div>
                </div>
              </div>

              <div className="about-profile-footer-tags">
                <span className="about-cyber-pill">CGPA: {PROFILE.cgpa}</span>
                <span className="about-cyber-pill">Class of 2027</span>
                <span className="about-cyber-pill">DSA in Java</span>
              </div>
            </motion.div>

            {/* Professional Overview & Engineering Focus Card */}
            <motion.div variants={itemVariants} className="about-objective-card">
              <div>
                <div className="about-objective-header" style={{ marginBottom: '1rem' }}>
                  <h3 className="about-objective-title">
                    <Compass size={22} className="about-objective-icon-glow" />
                    Full Stack Engineering &amp; Security Mindset
                  </h3>
                </div>

                <p className="about-objective-text">
                  I am a Computer Science &amp; Engineering undergraduate specializing in{' '}
                  <span className="about-hl">Cyber Security</span> at {PROFILE.college}. My focus lies in{' '}
                  <span className="about-hl">Java Full Stack Development</span>, designing responsive user interfaces with{' '}
                  <span className="about-hl">React.js</span> and scalable backend services using{' '}
                  <span className="about-hl">Spring Boot</span>, <span className="about-hl">Node.js</span>, and Express.js.
                </p>

                <p className="about-objective-text" style={{ marginTop: '0.9rem' }}>
                  Across academic coursework, internships, and personal projects, I build clean{' '}
                  <span className="about-hl">REST APIs</span> backed by relational and NoSQL databases such as{' '}
                  <span className="about-hl">MySQL</span> and <span className="about-hl">MongoDB</span>, while continuously strengthening my foundation in{' '}
                  <span className="about-hl">Problem-Solving &amp; DSA</span> and secure software development practices.
                </p>
              </div>

              <div className="about-pillars-grid">
                <div className="about-pillar-box">
                  <span className="about-pillar-heading">
                    <Code2 size={14} style={{ color: 'var(--about-electric-cyan)' }} />
                    Full Stack Web
                  </span>
                  <span className="about-pillar-desc">
                    React.js SPAs paired with Java, Spring Boot &amp; Node.js APIs.
                  </span>
                </div>

                <div className="about-pillar-box">
                  <span className="about-pillar-heading">
                    <Database size={14} style={{ color: 'var(--about-electric-cyan)' }} />
                    Data Layer
                  </span>
                  <span className="about-pillar-desc">
                    Structured SQL schemas in MySQL &amp; flexible documents in MongoDB.
                  </span>
                </div>

                <div className="about-pillar-box">
                  <span className="about-pillar-heading">
                    <Shield size={14} style={{ color: 'var(--about-electric-cyan)' }} />
                    Security &amp; DSA
                  </span>
                  <span className="about-pillar-desc">
                    Security-aware coding principles and algorithmic problem solving.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Core Competencies Subheader */}
          <div className="about-subheading-wrap">
            <h3 className="about-subheading-title">Core Competencies</h3>
            <p className="about-subheading-desc">
              Practical development disciplines bridging frontend engineering, backend APIs, databases, and security.
            </p>
          </div>

          <div className="about-comp-grid">
            {COMPETENCY_GROUPS.map((group) => (
              <motion.div key={group.title} variants={itemVariants} className="about-comp-card">
                <div className="about-comp-header">
                  <div className="about-comp-header-left">
                    <div className="about-comp-icon-wrap">{group.icon}</div>
                    <h4 className="about-comp-category-title">{group.title}</h4>
                  </div>
                  <span className="about-comp-count">{group.skills.length}</span>
                </div>

                <div className="about-skills-badge-list">
                  {group.skills.map((skill) => (
                    <span key={skill} className="about-skill-chip">
                      <span className="about-skill-chip-icon">•</span>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Education History (3 Equal Cards) */}
          <div className="about-subheading-wrap" style={{ marginTop: '1rem' }}>
            <h3 className="about-subheading-title">Education History</h3>
            <p className="about-subheading-desc">
              Academic qualifications, CGPA performance, and relevant computer science coursework.
            </p>
          </div>

          <div id="education-history" className="edu-cards-grid">
            {EDUCATION_HISTORY.map((edu, idx) => {
              const isPursuing = edu.status === 'Pursuing';
              return (
                <motion.article
                  key={edu.degree}
                  variants={itemVariants}
                  className="edu-card"
                >
                  {/* 1. Header: Icon & Status Badge */}
                  <div className="edu-card-top">
                    <div className="edu-icon-box" aria-hidden="true">
                      {getEducationIcon(idx)}
                    </div>
                    <span className={`edu-status-badge ${isPursuing ? 'edu-status-pursuing' : 'edu-status-completed'}`}>
                      {isPursuing ? <Clock size={12} /> : <CheckCircle2 size={12} />}
                      {edu.status}
                    </span>
                  </div>

                  {/* 2. Degree Title */}
                  <h4 className="edu-degree-title">{edu.degree}</h4>

                  {/* 3. Institution Name */}
                  <div className="edu-inst-row">
                    <Building2 size={15} className="edu-meta-icon" aria-hidden="true" />
                    <span>{edu.institution}</span>
                  </div>

                  {/* 4. Academic Duration */}
                  <div className="edu-duration-row">
                    <Calendar size={14} className="edu-meta-icon" aria-hidden="true" />
                    <span>{edu.period}</span>
                  </div>

                  {/* 5. Prominent CGPA Display */}
                  <div className="edu-cgpa-box">
                    <span className="edu-cgpa-label">{edu.gradeLabel}</span>
                    <span className="edu-cgpa-value">{edu.gradeValue}</span>
                  </div>

                  {/* 6. Coursework / Subjects / Achievement */}
                  <div className="edu-tags-section">
                    <span className="edu-tags-heading">{edu.tagsLabel}</span>
                    <div className="edu-tags-list">
                      {edu.tags.map((tag) => (
                        <span key={tag} className="edu-tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>

      <style>{`
        .edu-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 1.5rem;
          align-items: stretch;
          position: relative;
          z-index: 1;
        }

        .edu-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 18px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          height: 100%;
          box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.35);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .edu-card:hover {
          transform: translateY(-4px);
          border-color: rgba(var(--accent-rgb), 0.45);
          box-shadow: 0 14px 30px -14px rgba(var(--accent-rgb), 0.22);
        }

        .edu-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .edu-icon-box {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(var(--accent-rgb), 0.1);
          border: 1px solid rgba(var(--accent-rgb), 0.25);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .edu-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          height: 26px;
          padding: 0 11px;
          border-radius: 9999px;
          font-family: var(--font-mono);
          font-size: 11.5px;
          font-weight: 600;
          line-height: 1;
        }

        .edu-status-pursuing {
          background: rgba(37, 99, 235, 0.14);
          color: #60a5fa;
          border: 1px solid rgba(56, 189, 248, 0.32);
        }

        :root:not(.dark) .edu-status-pursuing {
          background: rgba(37, 99, 235, 0.1);
          color: #1d4ed8;
        }

        .edu-status-completed {
          background: rgba(16, 185, 129, 0.12);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .edu-degree-title {
          font-size: 19px;
          font-weight: 600;
          line-height: 1.35;
          color: var(--text-primary);
          font-family: var(--font-display);
          margin: 0;
          min-height: 78px;
        }

        .edu-inst-row {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 14.5px;
          font-weight: 500;
          line-height: 1.45;
          color: var(--text-secondary);
          min-height: 42px;
        }

        .edu-duration-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
        }

        .edu-meta-icon {
          color: var(--accent);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .edu-duration-row .edu-meta-icon {
          margin-top: 0;
        }

        .edu-cgpa-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 12px 14px;
          border-radius: 12px;
          background: rgba(var(--accent-rgb), 0.08);
          border: 1px solid rgba(var(--accent-rgb), 0.24);
        }

        .edu-cgpa-label {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.4px;
          color: var(--text-secondary);
        }

        .edu-cgpa-value {
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 700;
          color: var(--accent);
          font-variant-numeric: tabular-nums;
        }

        .edu-tags-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding-top: 14px;
          border-top: 1px solid var(--border-color);
        }

        .edu-tags-heading {
          font-family: var(--font-mono);
          font-size: 11.5px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-muted);
        }

        .edu-tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .edu-tag-chip {
          display: inline-flex;
          align-items: center;
          height: 26px;
          padding: 0 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          color: var(--text-primary);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
        }

        @media (max-width: 1024px) {
          .edu-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .edu-cards-grid {
            grid-template-columns: 1fr;
          }
          .edu-degree-title,
          .edu-inst-row {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
