import { useState, useEffect, useMemo } from 'react';
import { LayoutGrid, List, Search, X, Wrench, Sparkles, Layers } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import ProjectCard from './ProjectCard';
import {
  PROJECTS_DATA,
  FEATURED_PROJECT_SLUGS,
  mergeWithApiProjects,
} from '../data/projectsData';

const FILTERS = ['All', 'Full Stack', 'Java', 'React', 'Backend', 'Frontend', 'Database'];

const matchesCategoryFilter = (project, filterName) => {
  if (filterName === 'All') return true;
  const techs = (project.technologies || []).map((t) => t.toLowerCase().trim());

  const hasFront = techs.some((t) =>
    ['react.js', 'react', 'html5', 'css3', 'javascript'].includes(t)
  );
  const hasBack = techs.some((t) =>
    [
      'node.js',
      'express.js',
      'spring boot',
      'spring security',
      'java',
      'jdbc',
      'python',
      'rest api',
      'socket.io',
      'jwt',
    ].includes(t)
  );
  const hasDb = techs.some((t) => ['mysql', 'mongodb', 'jdbc'].includes(t));

  switch (filterName) {
    case 'Full Stack':
      return hasFront && (hasBack || hasDb);
    case 'Java':
      return techs.some((t) => t === 'java' || t === 'jdbc' || t.includes('spring'));
    case 'React':
      return techs.some((t) => t.includes('react'));
    case 'Backend':
      return hasBack;
    case 'Frontend':
      return hasFront;
    case 'Database':
      return hasDb;
    default:
      return true;
  }
};

const Projects = ({ onNavigate }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    let ignore = false;
    const loadProjects = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';
        const res = await fetch(`${API_URL}/api/projects`);
        if (!res.ok) throw new Error(`Server returned ${res.status}`);
        const json = await res.json();
        if (ignore) return;
        const apiList = json.success && Array.isArray(json.data) ? json.data : [];
        setProjects(mergeWithApiProjects(apiList));
      } catch (err) {
        if (ignore) return;
        console.warn('API fetch failed. Using centralized projects data.', err.message);
        setProjects(PROJECTS_DATA);
      } finally {
        if (!ignore) setLoading(false);
      }
    };
    loadProjects();
    return () => {
      ignore = true;
    };
  }, []);

  // Partition into 3 non-overlapping groups
  const { featuredAll, completedAll, inDevAll } = useMemo(() => {
    const featured = projects
      .filter((p) => p.featured && p.status !== 'in-development')
      .sort(
        (a, b) =>
          FEATURED_PROJECT_SLUGS.indexOf(a.id) - FEATURED_PROJECT_SLUGS.indexOf(b.id)
      );
    const featuredIds = new Set(featured.map((p) => p.id));
    const completed = projects.filter(
      (p) => p.status !== 'in-development' && !featuredIds.has(p.id)
    );
    const inDev = projects.filter((p) => p.status === 'in-development');
    return { featuredAll: featured, completedAll: completed, inDevAll: inDev };
  }, [projects]);

  const query = searchQuery.trim().toLowerCase();

  const matchesSearch = (project) => {
    if (!query) return true;
    return (
      project.title.toLowerCase().includes(query) ||
      (project.technologies || []).some((t) => t.toLowerCase().includes(query))
    );
  };

  // Accurate per-filter counts respecting active search query
  const filterCounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const searchable = projects.filter((project) => {
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        (project.technologies || []).some((t) => t.toLowerCase().includes(q))
      );
    });
    const counts = {};
    for (const f of FILTERS) {
      counts[f] = searchable.filter((p) => matchesCategoryFilter(p, f)).length;
    }
    return counts;
  }, [projects, searchQuery]);

  const featuredVisible = featuredAll.filter(
    (p) => matchesSearch(p) && matchesCategoryFilter(p, filter)
  );
  const completedVisible = completedAll.filter(
    (p) => matchesSearch(p) && matchesCategoryFilter(p, filter)
  );
  const inDevVisible = inDevAll.filter(
    (p) => matchesSearch(p) && matchesCategoryFilter(p, filter)
  );

  const totalVisible =
    featuredVisible.length + completedVisible.length + inDevVisible.length;

  return (
    <section
      id="projects"
      style={{ backgroundColor: 'var(--bg-secondary)', transition: 'background-color var(--transition-normal)' }}
    >
      <div className="container">
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Engineering Showcase</span>
        </div>

        <h2 className="section-title proj-main-heading">My Projects</h2>
        <p className="section-subtitle proj-main-subtitle">
          Full-stack web applications, Java database systems, and active builds with dedicated project case studies.
        </p>

        {/* Search, Filter Pills & View Mode Toolbar */}
        <div className="proj-toolbar">
          <div className="proj-toolbar-top">
            <div className="proj-search-wrap">
              <Search size={17} className="proj-search-icon" aria-hidden="true" />
              <input
                type="text"
                aria-label="Search projects by title or technology"
                placeholder="Search by project title or technology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="proj-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="proj-search-clear"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="proj-toolbar-right">
              <span className="proj-count-summary">
                Showing <strong>{totalVisible}</strong> of {projects.length} projects
              </span>

              <div className="proj-view-toggle" role="group" aria-label="Layout toggle">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`proj-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                >
                  <LayoutGrid size={15} /> Grid
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  className={`proj-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                >
                  <List size={15} /> List
                </button>
              </div>
            </div>
          </div>

          <div className="proj-filters-row" role="tablist" aria-label="Filter projects by technology">
            {FILTERS.map((f) => {
              const isActive = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(f)}
                  className={`proj-filter-pill ${isActive ? 'active' : ''}`}
                >
                  <span>{f}</span>
                  <span className="proj-filter-count">{filterCounts[f] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading / Empty / Sections */}
        {loading ? (
          <div className="proj-grid-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="proj-card" style={{ height: '380px' }}>
                <div className="skeleton-pulse" style={{ height: '190px', width: '100%' }} />
                <div style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div className="skeleton-pulse" style={{ height: '20px', width: '65%', borderRadius: '6px' }} />
                  <div className="skeleton-pulse" style={{ height: '14px', width: '100%', borderRadius: '6px' }} />
                  <div className="skeleton-pulse" style={{ height: '14px', width: '85%', borderRadius: '6px' }} />
                </div>
              </div>
            ))}
          </div>
        ) : totalVisible === 0 ? (
          <div className="proj-empty-state">
            <Search size={36} style={{ color: 'var(--accent)', marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.4rem' }}>
              No matching projects found
            </h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '460px', margin: '0 auto 1.25rem' }}>
              No projects matched {searchQuery ? `"${searchQuery}"` : 'your selection'} under the{' '}
              <strong>{filter}</strong> filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setSearchQuery('');
              }}
              className="btn btn-gradient"
              style={{ padding: '0.6rem 1.5rem', fontSize: '0.88rem' }}
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <div className="proj-sections-stack">
            {/* 1. FEATURED PROJECTS */}
            {featuredVisible.length > 0 && (
              <div id="featured-projects" className="proj-group-block">
                <div className="proj-group-header">
                  <div className="proj-group-title-wrap">
                    <Sparkles size={18} style={{ color: 'var(--accent)' }} />
                    <h3 className="proj-group-title">Featured Projects</h3>
                    <span className="proj-group-count">{featuredVisible.length}</span>
                  </div>
                  <p className="proj-group-desc">
                    Core full-stack and Java database builds highlighting end-to-end engineering.
                  </p>
                </div>

                <div className="proj-grid-3">
                  <AnimatePresence mode="popLayout">
                    {featuredVisible.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        viewMode="grid"
                        isFeaturedSpotlight
                        onNavigate={onNavigate}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* 2. COMPLETED PROJECTS */}
            {completedVisible.length > 0 && (
              <div id="completed-projects" className="proj-group-block">
                <div className="proj-group-header">
                  <div className="proj-group-title-wrap">
                    <Layers size={18} style={{ color: '#10b981' }} />
                    <h3 className="proj-group-title">Completed Projects</h3>
                    <span className="proj-group-count">{completedVisible.length}</span>
                  </div>
                  <p className="proj-group-desc">
                    Completed web, Java, and database applications.
                  </p>
                </div>

                <div className={viewMode === 'grid' ? 'proj-grid-3' : 'proj-list-stack'}>
                  <AnimatePresence mode="popLayout">
                    {completedVisible.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        viewMode={viewMode}
                        isFeaturedSpotlight={false}
                        onNavigate={onNavigate}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* 3. IN-DEVELOPMENT PROJECTS */}
            {inDevVisible.length > 0 && (
              <div id="in-development-projects" className="proj-group-block">
                <div className="proj-group-header">
                  <div className="proj-group-title-wrap">
                    <Wrench size={18} style={{ color: '#f59e0b' }} />
                    <h3 className="proj-group-title">In-Development Projects</h3>
                    <span className="proj-group-count proj-group-count-amber">{inDevVisible.length}</span>
                  </div>
                  <p className="proj-group-desc">
                    Active builds currently in progress; repositories and live deployments are linked as completed.
                  </p>
                </div>

                <div className={viewMode === 'grid' ? 'proj-grid-3' : 'proj-list-stack'}>
                  <AnimatePresence mode="popLayout">
                    {inDevVisible.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        viewMode={viewMode}
                        isFeaturedSpotlight={false}
                        onNavigate={onNavigate}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .proj-main-heading {
          font-size: clamp(32px, 3.2vw, 36px);
        }

        .proj-main-subtitle {
          font-size: 15.5px;
          line-height: 1.6;
        }

        .proj-toolbar {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2.5rem;
          padding: 1.25rem;
          border-radius: 16px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
        }

        .proj-toolbar-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .proj-search-wrap {
          position: relative;
          flex: 1 1 280px;
          max-width: 420px;
        }

        .proj-search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }

        .proj-search-input {
          width: 100%;
          padding: 0.65rem 2.4rem 0.65rem 2.65rem;
          border-radius: 10px;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
          color: var(--text-primary);
          font-size: 14px;
          outline: none;
          transition: border-color var(--transition-fast);
        }

        .proj-search-input:focus {
          border-color: var(--accent);
        }

        .proj-search-clear {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          padding: 4px;
        }

        .proj-toolbar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .proj-count-summary {
          font-size: 13px;
          color: var(--text-secondary);
          font-family: var(--font-mono);
        }

        .proj-view-toggle {
          display: flex;
          background: var(--bg-tertiary);
          padding: 3px;
          border-radius: 10px;
          border: 1px solid var(--border-color);
        }

        .proj-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          height: 32px;
          padding: 0 12px;
          font-size: 13px;
          font-weight: 600;
          border-radius: 7px;
          border: none;
          cursor: pointer;
          background: transparent;
          color: var(--text-secondary);
          transition: all 0.2s ease;
        }

        .proj-toggle-btn.active {
          background: #2563eb;
          color: #ffffff;
        }

        .proj-filters-row {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .proj-filter-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          height: 32px;
          padding: 0 12px;
          font-size: 13px;
          font-weight: 600;
          border-radius: 9999px;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .proj-filter-pill:hover {
          border-color: rgba(var(--accent-rgb), 0.45);
          color: var(--text-primary);
        }

        .proj-filter-pill.active {
          background: #2563eb;
          border-color: #2563eb;
          color: #ffffff;
        }

        .proj-filter-count {
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 1px 6px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.16);
        }

        .proj-filter-pill:not(.active) .proj-filter-count {
          background: rgba(var(--accent-rgb), 0.12);
          color: var(--accent);
        }

        .proj-sections-stack {
          display: flex;
          flex-direction: column;
          gap: 3.25rem;
        }

        .proj-group-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 0.5rem 1.5rem;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-color);
        }

        .proj-group-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .proj-group-title {
          font-size: 22px;
          font-weight: 700;
          font-family: var(--font-display);
          color: var(--text-primary);
          margin: 0;
        }

        .proj-group-count {
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 700;
          color: var(--accent);
          background: rgba(var(--accent-rgb), 0.1);
          border: 1px solid rgba(var(--accent-rgb), 0.25);
          padding: 2px 9px;
          border-radius: 9999px;
        }

        .proj-group-count-amber {
          color: #f59e0b;
          background: rgba(245, 158, 11, 0.1);
          border-color: rgba(245, 158, 11, 0.28);
        }

        .proj-group-desc {
          font-size: 14.5px;
          color: var(--text-secondary);
          margin: 0;
        }

        .proj-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 1.5rem;
          align-items: stretch;
        }

        .proj-list-stack {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .proj-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          width: 100%;
          height: 100%;
          box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.35);
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .proj-card:hover {
          transform: translateY(-4px);
          border-color: rgba(var(--accent-rgb), 0.45);
          box-shadow: 0 14px 30px -14px rgba(var(--accent-rgb), 0.22);
        }

        .proj-card-list {
          flex-direction: row;
          height: auto;
          min-height: 230px;
        }

        .proj-img-wrap {
          position: relative;
          width: 100%;
          height: 170px;
          overflow: hidden;
          flex-shrink: 0;
          border-bottom: 1px solid var(--border-color);
        }

        .proj-img-list {
          width: 280px;
          height: auto;
          border-bottom: none;
          border-right: 1px solid var(--border-color);
        }

        .proj-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }

        .proj-card:hover .proj-card-img {
          transform: scale(1.04);
        }

        .proj-card-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex: 1 1 auto;
          min-width: 0;
        }

        .proj-status-row {
          display: flex;
          align-items: center;
          height: 24px;
        }

        .proj-status-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          height: 24px;
          padding: 0 10px;
          border-radius: 9999px;
          font-size: 11.5px;
          font-weight: 600;
          line-height: 1;
          font-family: var(--font-mono);
        }

        .proj-status-featured {
          background: rgba(37, 99, 235, 0.16);
          color: #60a5fa;
          border: 1px solid rgba(56, 189, 248, 0.35);
        }

        :root:not(.dark) .proj-status-featured {
          background: rgba(37, 99, 235, 0.1);
          color: #1d4ed8;
        }

        .proj-status-completed {
          background: rgba(16, 185, 129, 0.12);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.32);
        }

        .proj-status-indev {
          background: rgba(245, 158, 11, 0.12);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.34);
        }

        .proj-card-title {
          font-size: 20px;
          font-weight: 600;
          line-height: 1.35;
          color: var(--text-primary);
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 54px;
        }

        .proj-card-desc {
          font-size: 14.5px;
          line-height: 1.55;
          color: var(--text-secondary);
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          height: 67px;
        }

        .proj-tech-row {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          align-content: flex-start;
          gap: 6px;
          min-height: 58px;
        }

        .proj-tech-badge {
          display: inline-flex;
          align-items: center;
          height: 26px;
          padding: 0 10px;
          border-radius: 6px;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          line-height: 1;
          color: var(--text-secondary);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          white-space: nowrap;
        }

        .proj-tech-more {
          color: var(--accent);
          border-color: rgba(var(--accent-rgb), 0.3);
          background: rgba(var(--accent-rgb), 0.08);
          font-weight: 600;
        }

        .proj-card-actions {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 6px;
          padding-top: 14px;
          margin-top: auto;
          border-top: 1px solid var(--border-color);
        }

        .proj-empty-state {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 3rem 1.5rem;
          text-align: center;
        }

        @media (max-width: 1024px) {
          .proj-grid-3 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .proj-grid-3 {
            grid-template-columns: 1fr;
          }
          .proj-card-list {
            flex-direction: column;
          }
          .proj-img-list {
            width: 100%;
            height: 170px;
            border-right: none;
            border-bottom: 1px solid var(--border-color);
          }
          .proj-card-title,
          .proj-card-desc,
          .proj-tech-row {
            min-height: auto;
            height: auto;
          }
          .proj-card-actions {
            gap: 5px;
          }
          .proj-card-actions .proj-btn {
            font-size: 11.5px;
            padding: 0 5px;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
