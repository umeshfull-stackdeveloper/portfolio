import { motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck, Lock, Globe, Network, KeyRound, AlertTriangle, SearchCheck, Layers } from 'lucide-react';

const SECURITY_PILLARS = [
  { label: 'Application Hardening', value: 'Input Validation • Parameterized SQL • XSS/CSRF Defense' },
  { label: 'Auth & API Defense', value: 'JWT • BCrypt Hashing • RBAC • Helmet & CORS' },
  { label: 'Network & Analysis', value: 'TCP/IP • SSL/TLS • OWASP Top 10 • SAST/DAST Basics' },
];

const SECURITY_CATEGORIES = [
  {
    title: 'Secure Coding Practices',
    level: 'Applied in Projects',
    badgeType: 'applied',
    icon: <ShieldCheck size={20} />,
    desc: 'Applying defensive input handling and parameterized database queries in Java JDBC and Node.js applications, alongside knowledge of common web injection defenses.',
    topics: [
      'SQL Injection',
      'Cross-Site Scripting (XSS)',
      'Cross-Site Request Forgery (CSRF)',
      'Input Validation',
    ],
  },
  {
    title: 'OWASP Top 10 Awareness',
    level: 'Security Knowledge',
    badgeType: 'knowledge',
    icon: <AlertTriangle size={20} />,
    desc: 'Academic and self-directed familiarity with critical OWASP Top 10 web application risks and secure architecture mitigations.',
    topics: [
      'Broken Access Control',
      'Cryptographic Failures',
      'Injection',
      'Security Misconfiguration',
      'SSRF',
    ],
  },
  {
    title: 'Authentication & Authorization',
    level: 'Working Knowledge',
    badgeType: 'knowledge',
    icon: <KeyRound size={20} />,
    desc: 'Practical familiarity with stateless identity workflows, token-based access, password hashing standards, and role-scoped authorization.',
    topics: [
      'JWT',
      'BCrypt',
      'Session Management',
      'Role-Based Access Control (RBAC)',
    ],
  },
  {
    title: 'API & Web Application Security',
    level: 'Applied in Projects',
    badgeType: 'applied',
    icon: <Globe size={20} />,
    desc: 'Securing Express.js and REST backends with Helmet HTTP headers, CORS policies, schema validation, and transport-level security.',
    topics: [
      'API Security',
      'HTTPS',
      'Secure HTTP Headers',
      'CORS',
      'Data Sanitization',
    ],
  },
  {
    title: 'Network Security',
    level: 'Core Knowledge',
    badgeType: 'core',
    icon: <Network size={20} />,
    desc: 'Foundational cybersecurity coursework covering internet protocol layers, encrypted transport channels, perimeter controls, and PKI trust.',
    topics: [
      'TCP/IP',
      'DNS',
      'Firewalls',
      'VPN',
      'SSL/TLS',
      'Digital Certificates',
    ],
  },
  {
    title: 'Vulnerability Assessment',
    level: 'Familiarity & Study',
    badgeType: 'core',
    icon: <SearchCheck size={20} />,
    desc: 'Introductory familiarity with static and dynamic inspection concepts, basic port checks, and reviewing application logs for misconfigurations.',
    topics: [
      'SAST',
      'DAST',
      'Vulnerability Identification',
      'Security Log Analysis',
      'Port Inspection',
    ],
  },
];

const CyberSecurity = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.07 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : 0.4, ease: 'easeOut' } },
  };

  return (
    <section id="security" className="sec-section">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">
            <Lock size={13} aria-hidden="true" />
            Cyber Security Engineering Focus
          </span>
        </div>

        <h2 className="section-title">Cyber Security &amp; Secure Coding</h2>
        <p className="section-subtitle">
          Integrating B.Tech Cyber Security fundamentals with practical full-stack application hardening—clearly separating applied implementation from foundational study.
        </p>

        {/* Architecture Posture Overview Strip */}
        <div className="sec-posture-bar">
          {SECURITY_PILLARS.map((pillar) => (
            <div key={pillar.label} className="sec-posture-item">
              <span className="sec-posture-label">
                <Layers size={13} aria-hidden="true" />
                {pillar.label}
              </span>
              <span className="sec-posture-val">{pillar.value}</span>
            </div>
          ))}
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-8% 0px' }}
          className="sec-cards-grid"
        >
          {SECURITY_CATEGORIES.map((category) => (
            <motion.article
              variants={itemVariants}
              key={category.title}
              className="sec-card"
            >
              <div className="sec-card-top">
                <div className="sec-icon-box" aria-hidden="true">
                  {category.icon}
                </div>
                <span className={`sec-level-badge sec-level-${category.badgeType}`}>
                  {category.level}
                </span>
              </div>

              <h3 className="sec-card-title">{category.title}</h3>
              <p className="sec-card-desc">{category.desc}</p>

              <div className="sec-topics-wrap">
                {category.topics.map((topic) => (
                  <span key={topic} className="sec-topic-chip">
                    {topic}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <style>{`
        .sec-section {
          background-color: var(--bg-primary);
          transition: background-color var(--transition-normal);
        }

        .sec-posture-bar {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
          margin-bottom: 1.75rem;
          padding: 1rem 1.25rem;
          border-radius: 14px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
        }

        .sec-posture-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sec-posture-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: var(--accent);
        }

        .sec-posture-val {
          font-size: 0.84rem;
          color: var(--text-secondary);
          line-height: 1.45;
        }

        .sec-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          gap: 1.5rem;
          align-items: stretch;
        }

        .sec-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.6rem;
          display: flex;
          flex-direction: column;
          gap: 0.95rem;
          height: 100%;
          box-shadow: var(--card-shadow);
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .sec-card:hover {
          transform: translateY(-3px);
          border-color: rgba(var(--accent-rgb), 0.42);
          box-shadow: 0 16px 34px -16px rgba(var(--accent-rgb), 0.2);
        }

        .sec-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .sec-icon-box {
          width: 42px;
          height: 42px;
          border-radius: 11px;
          background: rgba(var(--accent-rgb), 0.1);
          border: 1px solid rgba(var(--accent-rgb), 0.25);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sec-level-badge {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 9999px;
          white-space: nowrap;
        }

        .sec-level-applied {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.28);
        }

        .sec-level-knowledge {
          background: rgba(var(--accent-rgb), 0.1);
          color: var(--accent);
          border: 1px solid rgba(var(--accent-rgb), 0.28);
        }

        .sec-level-core {
          background: rgba(148, 163, 184, 0.1);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
        }

        .sec-card-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          font-family: var(--font-display);
          line-height: 1.3;
          margin: 0;
        }

        .sec-card-desc {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
        }

        .sec-topics-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-top: auto;
          padding-top: 0.85rem;
          border-top: 1px solid var(--border-color);
        }

        .sec-topic-chip {
          font-family: var(--font-mono);
          font-size: 11.5px;
          font-weight: 500;
          color: var(--text-primary);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 4px 9px;
          border-radius: 7px;
        }

        @media (max-width: 1024px) {
          .sec-posture-bar,
          .sec-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .sec-posture-bar,
          .sec-cards-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default CyberSecurity;
