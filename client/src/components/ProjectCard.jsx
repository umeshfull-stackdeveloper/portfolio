import { ExternalLink, FileText, FolderCheck, Sparkles, Clock } from 'lucide-react';
import { Github } from './BrandIcons';
import { motion, useReducedMotion } from 'framer-motion';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';

const MAX_VISIBLE_BADGES = 4;

const ProjectCard = ({ project, viewMode = 'grid', isFeaturedSpotlight = false, onNavigate }) => {
  const shouldReduceMotion = useReducedMotion();
  const isList = viewMode === 'list' && !isFeaturedSpotlight;
  const isInDev = project.status === 'in-development';
  const hasCaseStudy = Boolean(project.caseStudyLink);
  const hasGithub = Boolean(project.githubLink);
  const hasLiveDemo = !isInDev && Boolean(project.liveDemoLink);

  const technologies = project.technologies || [];
  const visibleTechs = technologies.slice(0, MAX_VISIBLE_BADGES);
  const extraTechCount = Math.max(0, technologies.length - MAX_VISIBLE_BADGES);

  const handleCaseStudyClick = (e) => {
    if (!project.caseStudyLink) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(project.caseStudyLink);
    }
  };

  return (
    <motion.article
      layout
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
      className={`proj-card ${isList ? 'proj-card-list' : ''}`}
    >
      {/* Card Cover Image */}
      <div className={`proj-img-wrap ${isList ? 'proj-img-list' : ''}`}>
        <img
          src={project.image || FALLBACK_IMAGE}
          alt={project.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="proj-card-img"
        />
      </div>

      {/* Card Body: 1. Status -> 2. Title -> 3. Description -> 4. Tech Badges -> 5. 3 Action Buttons */}
      <div className="proj-card-body">
        {/* 1. Status Badge */}
        <div className="proj-status-row">
          {isInDev ? (
            <span className="proj-status-badge proj-status-indev">
              <Clock size={12} /> In Development
            </span>
          ) : isFeaturedSpotlight ? (
            <span className="proj-status-badge proj-status-featured">
              <Sparkles size={12} /> Featured
            </span>
          ) : (
            <span className="proj-status-badge proj-status-completed">
              <FolderCheck size={12} /> Completed
            </span>
          )}
        </div>

        {/* 2. Project Title */}
        <h3 className="proj-card-title" title={project.title}>
          {project.title}
        </h3>

        {/* 3. Short Project Description */}
        <p className="proj-card-desc">{project.description}</p>

        {/* 4. Technology Stack Badges (max 4 + "+N more") */}
        <div className="proj-tech-row">
          {visibleTechs.map((tech) => (
            <span key={tech} className="proj-tech-badge">
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span
              className="proj-tech-badge proj-tech-more"
              title={technologies.slice(MAX_VISIBLE_BADGES).join(', ')}
            >
              +{extraTechCount} more
            </span>
          )}
        </div>

        {/* 5. Three Action Buttons: Case Study | Live Demo | GitHub */}
        <div className="proj-card-actions">
          {hasCaseStudy ? (
            <a
              href={project.caseStudyLink}
              onClick={handleCaseStudyClick}
              aria-label={`View case study for ${project.title}`}
              className="proj-btn proj-btn-case"
            >
              <FileText size={13} aria-hidden="true" />
              <span>Case Study</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              aria-label={`Case study unavailable for ${project.title}`}
              className="proj-btn proj-btn-case proj-btn-disabled"
            >
              <FileText size={13} aria-hidden="true" />
              <span>Case Study</span>
            </button>
          )}

          {hasLiveDemo ? (
            <a
              href={project.liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live demo for ${project.title}`}
              className="proj-btn proj-btn-live"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Live Demo — Coming Soon"
              aria-label={`Live demo coming soon for ${project.title}`}
              className="proj-btn proj-btn-live proj-btn-disabled"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Coming Soon</span>
            </button>
          )}

          {hasGithub ? (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View GitHub repository for ${project.title}`}
              className="proj-btn proj-btn-github"
            >
              <Github size={13} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="GitHub repository link pending"
              aria-label={`GitHub repository not yet linked for ${project.title}`}
              className="proj-btn proj-btn-github proj-btn-disabled"
            >
              <Github size={13} aria-hidden="true" />
              <span>GitHub</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
