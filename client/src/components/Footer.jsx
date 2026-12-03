import { useState, useEffect } from 'react';
import { Mail, ArrowUp, Download } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Security', href: '#security' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Resume', href: '#resume' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-brand">
            <a href="#home" className="site-footer-logo">
              Umesh<span style={{ color: 'var(--accent)' }}>.</span>
            </a>
            <p className="site-footer-tagline">
              Java Full Stack Developer &amp; B.Tech CSE (Cyber Security) Student — building secure, scalable applications.
            </p>
          </div>

          <div className="site-footer-socials">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="site-footer-social-btn"
            >
              <Github size={18} />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="site-footer-social-btn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send Email"
              className="site-footer-social-btn"
            >
              <Mail size={18} />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              aria-label="Download Resume PDF"
              className="site-footer-social-btn"
            >
              <Download size={18} />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="site-footer-links">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="site-footer-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-footer-bottom">
          <span>&copy; {currentYear} {PROFILE.name}. All Rights Reserved.</span>
          <span className="site-footer-stack">Built with React.js, Node.js, Express.js &amp; MongoDB</span>
        </div>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        className={`back-to-top ${showScrollTop ? 'visible' : ''}`}
        aria-label="Scroll Back to Top"
      >
        <ArrowUp size={18} />
      </button>

      <style>{`
        .site-footer {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding: 3rem 0 2.25rem;
          transition: background-color var(--transition-normal);
          position: relative;
          z-index: 10;
        }

        .site-footer-inner {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .site-footer-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .site-footer-brand {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          max-width: 480px;
        }

        .site-footer-logo {
          font-size: 1.45rem;
          font-weight: 700;
          text-decoration: none;
          color: var(--text-primary);
          letter-spacing: -0.03em;
          font-family: var(--font-display);
          width: fit-content;
        }

        .site-footer-tagline {
          font-size: 0.88rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.5;
        }

        .site-footer-socials {
          display: flex;
          gap: 0.65rem;
          align-items: center;
        }

        .site-footer-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .site-footer-social-btn:hover {
          border-color: rgba(var(--accent-rgb), 0.45);
          color: var(--accent);
          transform: translateY(-2px);
        }

        .site-footer-links {
          display: flex;
          gap: 0.75rem 1.5rem;
          flex-wrap: wrap;
          padding: 1.1rem 0;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }

        .site-footer-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .site-footer-link:hover {
          color: var(--accent);
        }

        .site-footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        .site-footer-stack {
          font-family: var(--font-mono);
          font-size: 0.76rem;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
