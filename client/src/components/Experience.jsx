import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, Award, Terminal, CheckCircle2, Building2, Hash, Layers } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="experience" style={{ backgroundColor: 'var(--bg-primary)', transition: 'background-color var(--transition-normal)' }}>
      <div className="container">
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Career Timeline</span>
        </div>

        <h2 className="section-title">Internship Experience</h2>
        <p className="section-subtitle">
          Structured timeline of verified software development, AI, and programming internships.
        </p>

        <div className="exp-timeline-wrapper">
          {/* Continuous Vertical Timeline Line */}
          <div className="exp-timeline-line" aria-hidden="true" />

          {INTERNSHIPS.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.role}`}
              className="exp-timeline-item"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: shouldReduceMotion ? 0 : idx * 0.12 }}
            >
              {/* Timeline Indicator Node */}
              <div className="exp-timeline-node" aria-hidden="true">
                <Briefcase size={18} />
              </div>

              {/* Experience Card */}
              <article className="exp-card">
                {/* Header: Designation, Organization, Work Mode, Duration */}
                <div className="exp-header">
                  <div className="exp-title-group">
                    <h3 className="exp-role-title">{exp.role}</h3>
                    <div className="exp-meta-sub">
                      <span className="exp-company-name">
                        <Building2 size={16} />
                        {exp.company}
                      </span>
                      <span className="exp-type-pill">
                        <span className="exp-type-dot" />
                        {exp.workMode}
                      </span>
                      {exp.internId && (
                        <span className="exp-id-badge" title="Internship Reference ID">
                          <Hash size={12} />
                          {exp.internId}
                        </span>
                      )}
                      {exp.program && (
                        <span className="exp-program-badge">
                          <Layers size={12} />
                          {exp.program}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="exp-duration-badge">
                    <Calendar size={14} style={{ color: 'var(--about-electric-cyan)' }} />
                    <span>{exp.dates} • {exp.duration}</span>
                  </div>
                </div>

                {/* Responsibilities */}
                <div>
                  <h4 className="exp-section-title">
                    <CheckCircle2 size={15} style={{ color: 'var(--about-electric-cyan)' }} />
                    Key Responsibilities
                  </h4>
                  <ul className="exp-resp-list">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="exp-resp-item">
                        <span className="exp-resp-bullet" aria-hidden="true" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Achievement */}
                <div className="exp-achievement-box">
                  <div className="exp-achievement-header">
                    <Award size={16} />
                    <span>Key Achievement</span>
                  </div>
                  <p className="exp-achievement-text">{exp.achievement}</p>
                </div>

                {/* Technologies Used */}
                <div>
                  <h4 className="exp-section-title">
                    <Terminal size={15} style={{ color: 'var(--about-electric-cyan)' }} />
                    Technologies Used
                  </h4>
                  <div className="exp-tech-list">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="exp-tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
