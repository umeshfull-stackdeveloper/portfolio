import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Download, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Security', href: '#security', id: 'security' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Certifications', href: '#certifications', id: 'certifications' },
  { name: 'Resume', href: '#resume', id: 'resume' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = ({ darkMode, setDarkMode }) => {
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const toggleMenu = () => setIsOpen((prev) => !prev);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-28% 0px -62% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navBackground = scrolled ? 'var(--glass-bg)' : 'transparent';
  const navBorder = scrolled ? '1px solid var(--border-color)' : '1px solid transparent';
  const navBlur = scrolled ? 'blur(16px)' : 'none';

  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={shouldReduceMotion ? { opacity: 1 } : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: scrolled ? '0.68rem 0' : '1.05rem 0',
        backgroundColor: navBackground,
        backdropFilter: navBlur,
        WebkitBackdropFilter: navBlur,
        borderBottom: navBorder,
        transition: 'padding 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, backdrop-filter 0.25s ease',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            if (typeof window !== 'undefined' && window.__replayLoader && window.scrollY < 80) {
              e.preventDefault();
              window.__replayLoader();
            }
          }}
          style={{
            fontSize: '1.42rem',
            fontWeight: 700,
            textDecoration: 'none',
            color: scrolled ? 'var(--text-primary)' : '#f8fafc',
            letterSpacing: '-0.03em',
            fontFamily: 'var(--font-display)',
            cursor: 'pointer',
            flexShrink: 0,
            display: 'inline-flex',
            alignItems: 'baseline',
          }}
          title="Click to replay intro animation"
        >
          Umesh<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        {/* Desktop Nav Links */}
        <div className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: '1.1rem' }}>
          <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              const baseColor = scrolled ? 'var(--text-secondary)' : '#cbd5e1';
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="nav-link-item"
                  style={{
                    color: isActive ? 'var(--accent)' : baseColor,
                    textDecoration: 'none',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.86rem',
                    fontFamily: 'var(--font-sans)',
                    padding: '0.45rem 0.62rem',
                    borderRadius: '8px',
                    transition: 'color 0.2s ease, background-color 0.2s ease',
                    position: 'relative',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      style={{
                        position: 'absolute',
                        bottom: '2px',
                        left: '0.62rem',
                        right: '0.62rem',
                        height: '2px',
                        background: 'var(--accent)',
                        borderRadius: '9999px',
                      }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              borderLeft: scrolled ? '1px solid var(--border-color)' : '1px solid rgba(148, 163, 184, 0.2)',
              paddingLeft: '0.9rem',
            }}
          >
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-gradient"
              style={{
                padding: '0.45rem 0.95rem',
                fontSize: '0.8rem',
                borderRadius: '10px',
                gap: '6px',
                height: '34px',
              }}
              title="Download Resume PDF"
            >
              <Download size={14} /> Resume
            </a>

            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined' && window.__replayLoader) {
                  window.__replayLoader();
                } else {
                  window.location.reload();
                }
              }}
              className="nav-icon-btn"
              aria-label="Replay intro animation"
              title="Replay Intro Animation"
            >
              <RotateCcw size={15} />
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="nav-icon-btn"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun size={16} style={{ color: '#fbbf24' }} /> : <Moon size={16} style={{ color: 'var(--accent)' }} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Buttons */}
        <div className="nav-mobile-buttons" style={{ display: 'none', gap: '0.65rem', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="nav-icon-btn"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={16} style={{ color: '#fbbf24' }} /> : <Moon size={16} style={{ color: 'var(--accent)' }} />}
          </button>

          <button
            type="button"
            onClick={toggleMenu}
            className="nav-icon-btn"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              padding: '1rem 1.5rem 1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
              borderBottom: '1px solid var(--border-color)',
              boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.5)',
              overflow: 'hidden',
              backgroundColor: 'var(--bg-secondary)',
              backdropFilter: 'blur(16px)',
            }}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                    textDecoration: 'none',
                    fontWeight: isActive ? 600 : 500,
                    fontSize: '0.96rem',
                    display: 'flex',
                    alignItems: 'center',
                    minHeight: '42px',
                    padding: '0 0.75rem',
                    borderRadius: '10px',
                    backgroundColor: isActive ? 'rgba(var(--accent-rgb), 0.1)' : 'transparent',
                  }}
                >
                  {link.name}
                </a>
              );
            })}

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              onClick={() => setIsOpen(false)}
              className="btn btn-gradient"
              style={{
                marginTop: '0.6rem',
                borderRadius: '10px',
                height: '44px',
                fontSize: '0.92rem',
              }}
            >
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-link-item:hover {
          color: var(--accent) !important;
          background-color: rgba(var(--accent-rgb), 0.08);
        }

        .nav-icon-btn {
          cursor: pointer;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
        }

        .nav-icon-btn:hover {
          border-color: rgba(var(--accent-rgb), 0.45);
          color: var(--text-primary);
        }

        @media (max-width: 1120px) {
          .nav-desktop {
            display: none !important;
          }
          .nav-mobile-buttons {
            display: flex !important;
          }
        }
      `}</style>
    </motion.nav>
  );
};

export default Navbar;
