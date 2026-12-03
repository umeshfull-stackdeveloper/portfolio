import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Sun,
  Moon,
  Layers,
  CheckCircle2,
  Wrench,
  ShieldAlert,
  Sparkles,
  FolderCheck,
  Clock,
  BookOpen,
  UserCheck,
  Code2,
  Image as ImageIcon,
} from 'lucide-react';
import { Github } from './BrandIcons';
import { PROJECTS_DATA, getProjectBySlug } from '../data/projectsData';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';

const ProjectDetails = ({ slug, onNavigate, darkMode, setDarkMode }) => {
  const project = getProjectBySlug(slug);
  const currentIdx = project ? PROJECTS_DATA.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIdx > 0 ? PROJECTS_DATA[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[currentIdx + 1] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const goBackToProjects = (e) => {
    e?.preventDefault();
    if (onNavigate) {
      onNavigate('/#projects');
    } else {
      window.location.href = '/#projects';
    }
  };

  if (!project) {
    return (
      <div className="pd-page">
        <div className="container" style={{ paddingTop: '5rem', paddingBottom: '5rem', textAlign: 'center' }}>
          <div className="pd-card" style={{ maxWidth: '540px', margin: '0 auto', padding: '3rem 2rem' }}>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              Project Case Study Not Found
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
              The requested project route does not match an active portfolio entry.
            </p>
            <a href="/#projects" onClick={goBackToProjects} className="btn btn-gradient">
              <ArrowLeft size={16} /> Back to Projects
            </a>
          </div>
        </div>
      </div>
    );
  }

  const isInDev = project.status === 'in-development';
  const hasLiveDemo = !isInDev && Boolean(project.liveDemoLink);
  const hasGithub = Boolean(project.githubLink);

  return (
    <div className="pd-page">
      {/* Sticky Top Header */}
      <header className="pd-topbar">
        <div className="container pd-topbar-inner">
          <a href="/#projects" onClick={goBackToProjects} className="pd-back-link">
            <ArrowLeft size={16} /> Back to Projects
          </a>

          <a
            href="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="pd-brand"
          >
            Umesh<span className="gradient-text">.</span>
          </a>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="pd-theme-btn"
          >
            {darkMode ? <Sun size={17} style={{ color: '#fbbf24' }} /> : <Moon size={17} style={{ color: 'var(--accent)' }} />}
          </button>
        </div>
      </header>

      <main className="container pd-main">
        {/* Hero Overview Banner */}
        <section className="pd-hero-card">
          <div className="pd-hero-content">
            <div className="pd-badge-row">
              {project.featured && (
                <span className="pd-badge pd-badge-featured">
                  <Sparkles size={13} /> Featured
                </span>
              )}
              <span className={`pd-badge ${isInDev ? 'pd-badge-indev' : 'pd-badge-completed'}`}>
                {isInDev ? <Clock size={13} /> : <FolderCheck size={13} />}
                {isInDev ? 'In Development' : 'Completed'}
              </span>
              <span className="pd-badge pd-badge-cat">
                <Layers size={13} /> {project.category}
              </span>
            </div>

            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-overview">{project.overview || project.description}</p>

            {/* Primary Action Buttons */}
            <div className="pd-hero-actions">
              {hasLiveDemo ? (
                <a
                  href={project.liveDemoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-btn proj-btn-live pd-btn-lg"
                >
                  <ExternalLink size={15} /> Live Demo
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Live Demo — Coming Soon"
                  className="proj-btn proj-btn-live proj-btn-disabled pd-btn-lg"
                >
                  <ExternalLink size={15} /> Coming Soon
                </button>
              )}

              {hasGithub ? (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-btn proj-btn-github pd-btn-lg"
                >
                  <Github size={15} /> GitHub
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="GitHub repository link pending"
                  className="proj-btn proj-btn-github proj-btn-disabled pd-btn-lg"
                >
                  <Github size={15} /> GitHub
                </button>
              )}

              <a
                href="/#projects"
                onClick={goBackToProjects}
                className="proj-btn proj-btn-case pd-btn-lg"
              >
                <ArrowLeft size={15} /> All Projects
              </a>
            </div>
          </div>

          <div className="pd-hero-img-wrap">
            <img
              src={project.image || FALLBACK_IMAGE}
              alt={project.title}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="pd-hero-img"
            />
          </div>
        </section>

        {/* Core Case Study Sections Grid */}
        <div className="pd-grid">
          <article className="pd-card">
            <h2 className="pd-section-heading">
              <ShieldAlert size={18} className="pd-icon" /> Problem Statement
            </h2>
            <p className="pd-body-text">{project.problemStatement}</p>
          </article>

          <article className="pd-card">
            <h2 className="pd-section-heading">
              <Layers size={18} className="pd-icon" /> Technologies Used
            </h2>
            <div className="pd-tech-grid">
              {(project.technologies || []).map((tech) => (
                <span key={tech} className="pd-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </article>

          <article className="pd-card">
            <h2 className="pd-section-heading">
              <CheckCircle2 size={18} style={{ color: '#10b981' }} /> Key Features
            </h2>
            <ul className="pd-list">
              {(project.features || []).map((feat, idx) => (
                <li key={idx}>{feat}</li>
              ))}
            </ul>
          </article>

          <article className="pd-card">
            <h2 className="pd-section-heading">
              <UserCheck size={18} className="pd-icon" /> My Role &amp; Contributions
            </h2>
            <ul className="pd-list">
              {(project.contributions || []).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        {/* Implementation Details */}
        {project.implementationDetails && project.implementationDetails.length > 0 && (
          <article className="pd-card" style={{ marginTop: '1.5rem' }}>
            <h2 className="pd-section-heading">
              <Code2 size={18} className="pd-icon" /> Implementation Details
            </h2>
            <ol className="pd-ordered-list">
              {project.implementationDetails.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </article>
        )}

        {/* Challenges & Solutions */}
        <article className="pd-card" style={{ marginTop: '1.5rem' }}>
          <h2 className="pd-section-heading">
            <Wrench size={18} className="pd-icon" /> Challenges &amp; Solutions
          </h2>
          <div className="pd-cs-grid">
            {(project.challenges || []).map((challenge, idx) => (
              <div key={idx} className="pd-cs-pair">
                <div className="pd-cs-box">
                  <span className="pd-cs-label">Challenge</span>
                  <p>{challenge}</p>
                </div>
                {project.solutions?.[idx] && (
                  <div className="pd-cs-box">
                    <span className="pd-cs-label pd-cs-label-sol">Solution</span>
                    <p>{project.solutions[idx]}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </article>

        {/* Screenshots */}
        {project.screenshots && project.screenshots.length > 0 && (
          <article className="pd-card" style={{ marginTop: '1.5rem' }}>
            <h2 className="pd-section-heading">
              <ImageIcon size={18} className="pd-icon" /> Screenshots
            </h2>
            <div className="pd-screenshots-grid">
              {project.screenshots.map((src, idx) => (
                <div key={idx} className="pd-screenshot-frame">
                  <img
                    src={src}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </div>
              ))}
            </div>
          </article>
        )}

        {/* Previous / Next Case Study Navigation */}
        <nav className="pd-pager" aria-label="Case study pagination">
          {prevProject ? (
            <a
              href={prevProject.caseStudyLink}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(prevProject.caseStudyLink);
                }
              }}
              className="pd-pager-link"
            >
              <span className="pd-pager-kicker">
                <ArrowLeft size={13} /> Previous Project
              </span>
              <strong>{prevProject.title}</strong>
            </a>
          ) : (
            <div />
          )}

          {nextProject && (
            <a
              href={nextProject.caseStudyLink}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(nextProject.caseStudyLink);
                }
              }}
              className="pd-pager-link pd-pager-next"
            >
              <span className="pd-pager-kicker">
                Next Project <ArrowRight size={13} />
              </span>
              <strong>{nextProject.title}</strong>
            </a>
          )}
        </nav>

        <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
          <a href="/#projects" onClick={goBackToProjects} className="btn btn-outline">
            <BookOpen size={16} /> Return to Portfolio Projects
          </a>
        </div>
      </main>

      <style>{`
        .pd-page {
          min-height: 100vh;
          background-color: var(--bg-primary);
          color: var(--text-primary);
          padding-bottom: 4.5rem;
        }

        .pd-topbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-color);
          padding: 0.9rem 0;
        }

        .pd-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .pd-back-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: var(--accent);
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          padding: 0.45rem 0.85rem;
          border-radius: 10px;
          border: 1px solid rgba(var(--accent-rgb), 0.25);
          background: rgba(var(--accent-rgb), 0.08);
          transition: all var(--transition-fast);
        }

        .pd-back-link:hover {
          background: rgba(var(--accent-rgb), 0.16);
          transform: translateX(-2px);
        }

        .pd-brand {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--text-primary);
          text-decoration: none;
          font-family: var(--font-display);
        }

        .pd-theme-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .pd-main {
          padding-top: 2.25rem;
        }

        .pd-hero-card {
          display: grid;
          grid-template-columns: 1.25fr 0.95fr;
          gap: 2.25rem;
          align-items: center;
          padding: 2rem;
          border-radius: 18px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.4);
          margin-bottom: 1.75rem;
        }

        .pd-badge-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .pd-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 9999px;
          font-family: var(--font-mono);
        }

        .pd-badge-featured {
          background: rgba(37, 99, 235, 0.16);
          color: #60a5fa;
          border: 1px solid rgba(56, 189, 248, 0.35);
        }

        .pd-badge-completed {
          background: rgba(16, 185, 129, 0.12);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .pd-badge-indev {
          background: rgba(245, 158, 11, 0.12);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.35);
        }

        .pd-badge-cat {
          background: rgba(var(--accent-rgb), 0.1);
          color: var(--accent);
          border: 1px solid rgba(var(--accent-rgb), 0.25);
        }

        .pd-title {
          font-size: clamp(1.8rem, 3.6vw, 2.45rem);
          font-weight: 700;
          line-height: 1.18;
          font-family: var(--font-display);
          margin: 0 0 0.85rem;
        }

        .pd-overview {
          font-size: 15.5px;
          line-height: 1.7;
          color: var(--text-secondary);
          margin: 0 0 1.4rem;
        }

        .pd-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.65rem;
        }

        .pd-btn-lg {
          height: 38px !important;
          padding: 0 16px !important;
          font-size: 13.5px !important;
        }

        .pd-hero-img-wrap {
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid var(--border-color);
          height: 270px;
        }

        .pd-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pd-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
        }

        .pd-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.65rem;
          box-shadow: 0 8px 24px -14px rgba(0, 0, 0, 0.35);
        }

        .pd-section-heading {
          font-size: 1.08rem;
          font-weight: 700;
          font-family: var(--font-display);
          display: flex;
          align-items: center;
          gap: 9px;
          margin: 0 0 0.9rem;
          padding-bottom: 0.65rem;
          border-bottom: 1px solid var(--border-color);
        }

        .pd-icon {
          color: var(--accent);
        }

        .pd-body-text {
          color: var(--text-secondary);
          line-height: 1.65;
          margin: 0;
          font-size: 14.5px;
        }

        .pd-list,
        .pd-ordered-list {
          margin: 0;
          padding-left: 1.25rem;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          line-height: 1.6;
          font-size: 14.5px;
        }

        .pd-tech-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .pd-tech-pill {
          font-family: var(--font-mono);
          font-size: 12.5px;
          font-weight: 600;
          color: var(--accent);
          background: rgba(var(--accent-rgb), 0.1);
          border: 1px solid rgba(var(--accent-rgb), 0.25);
          padding: 0.35rem 0.8rem;
          border-radius: 8px;
        }

        .pd-cs-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .pd-cs-pair {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .pd-cs-box {
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
        }

        .pd-cs-box p {
          margin: 0.35rem 0 0;
          font-size: 14px;
          line-height: 1.55;
          color: var(--text-secondary);
        }

        .pd-cs-label {
          font-family: var(--font-mono);
          font-size: 11.5px;
          font-weight: 700;
          text-transform: uppercase;
          color: #f59e0b;
        }

        .pd-cs-label-sol {
          color: #10b981;
        }

        .pd-screenshots-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1rem;
        }

        .pd-screenshot-frame {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--border-color);
          max-height: 300px;
        }

        .pd-screenshot-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .pd-pager {
          margin-top: 2rem;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .pd-pager-link {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          padding: 1.1rem 1.3rem;
          border-radius: 14px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          text-decoration: none;
          color: var(--text-primary);
          transition: all var(--transition-fast);
        }

        .pd-pager-link:hover {
          border-color: var(--accent);
          transform: translateY(-2px);
        }

        .pd-pager-next {
          text-align: right;
          align-items: flex-end;
        }

        .pd-pager-kicker {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-family: var(--font-mono);
          color: var(--accent);
        }

        @media (max-width: 900px) {
          .pd-hero-card,
          .pd-grid,
          .pd-cs-pair,
          .pd-pager {
            grid-template-columns: 1fr;
          }
          .pd-hero-img-wrap {
            height: 210px;
          }
        }
      `}</style>
    </div>
  );
};

export default ProjectDetails;
