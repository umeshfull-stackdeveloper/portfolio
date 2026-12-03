import { Layout, Server, Database, Wrench, Plug, Layers, Cloud } from 'lucide-react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiSpringboot, SiExpress, SiMysql, SiMongodb, SiPostman, SiVercel, SiEclipseide } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { motion, useReducedMotion } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    subtitle: 'UI Engineering',
    icon: Layout,
    items: [
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'JavaScript', icon: FaJs },
      { name: 'React.js', icon: FaReact },
    ],
  },
  {
    title: 'Backend',
    subtitle: 'APIs & Architecture',
    icon: Server,
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express.js', icon: SiExpress },
      { name: 'REST APIs', icon: Plug },
      { name: 'JDBC', icon: Layers },
    ],
  },
  {
    title: 'Database',
    subtitle: 'Data Persistence',
    icon: Database,
    items: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    title: 'Tools',
    subtitle: 'Workflow & Cloud',
    icon: Wrench,
    items: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'Postman', icon: SiPostman },
      { name: 'VS Code', icon: VscVscode },
      { name: 'Eclipse', icon: SiEclipseide },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Render', icon: Cloud },
    ],
  },
];

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.4, ease: 'easeOut' },
    },
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Technical Stack</span>
        </div>

        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Core languages, backend frameworks, databases, and engineering tools used to build and ship reliable software.
        </p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8% 0px' }}
          className="skills-cards-grid"
        >
          {SKILL_CATEGORIES.map((category) => {
            const CategoryIcon = category.icon;
            return (
              <motion.article
                key={category.title}
                variants={cardVariants}
                className="skills-cat-card"
              >
                <div className="skills-cat-header">
                  <div className="skills-cat-header-left">
                    <div className="skills-cat-icon" aria-hidden="true">
                      <CategoryIcon size={18} />
                    </div>
                    <div>
                      <h3 className="skills-cat-title">{category.title}</h3>
                      <span className="skills-cat-sub">{category.subtitle}</span>
                    </div>
                  </div>
                  <span className="skills-cat-count">{category.items.length}</span>
                </div>

                <div className="skills-chip-wrap">
                  {category.items.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <span key={skill.name} className="skills-chip">
                        <SkillIcon size={14} className="skills-chip-icon" aria-hidden="true" />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <style>{`
        .skills-section {
          background-color: var(--bg-secondary);
          transition: background-color var(--transition-normal);
        }

        .skills-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 1.25rem;
          align-items: stretch;
        }

        .skills-cat-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.4rem;
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
          height: 100%;
          box-shadow: var(--card-shadow);
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .skills-cat-card:hover {
          transform: translateY(-3px);
          border-color: rgba(var(--accent-rgb), 0.42);
          box-shadow: 0 16px 34px -16px rgba(var(--accent-rgb), 0.18);
        }

        .skills-cat-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.65rem;
          padding-bottom: 0.85rem;
          border-bottom: 1px solid var(--border-color);
        }

        .skills-cat-header-left {
          display: flex;
          align-items: center;
          gap: 0.7rem;
        }

        .skills-cat-icon {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(var(--accent-rgb), 0.1);
          border: 1px solid rgba(var(--accent-rgb), 0.25);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .skills-cat-title {
          font-size: 1.02rem;
          font-weight: 600;
          color: var(--text-primary);
          font-family: var(--font-display);
          margin: 0;
          line-height: 1.2;
        }

        .skills-cat-sub {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          color: var(--text-muted);
          display: block;
          margin-top: 2px;
        }

        .skills-cat-count {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--accent);
          background: rgba(var(--accent-rgb), 0.1);
          border: 1px solid rgba(var(--accent-rgb), 0.24);
          padding: 2px 8px;
          border-radius: 9999px;
        }

        .skills-chip-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          align-content: flex-start;
        }

        .skills-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 11px;
          border-radius: 9px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          font-size: 0.82rem;
          font-weight: 500;
          line-height: 1.2;
          transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
        }

        .skills-chip-icon {
          color: var(--accent);
          flex-shrink: 0;
        }

        .skills-chip:hover {
          border-color: rgba(var(--accent-rgb), 0.45);
          background: rgba(var(--accent-rgb), 0.08);
          color: var(--accent);
        }

        @media (max-width: 1120px) {
          .skills-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .skills-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
