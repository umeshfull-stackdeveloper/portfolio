import {
  ArrowRight,
  Download,
  ChevronDown,
  Award,
  Briefcase,
  Code,
  GraduationCap,
  Shield,
  Mail,
  Plug,
  CheckCircle2,
} from 'lucide-react';
import {
  FaJava,
  FaReact,
  FaNodeJs,
  FaJs,
} from 'react-icons/fa';
import {
  SiSpringboot,
  SiExpress,
  SiMysql,
  SiMongodb,
  SiNextdotjs,
} from 'react-icons/si';
import { motion, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, LeetCode } from './BrandIcons';
import heroPortrait from '../assets/hero-portrait.png';
import { PROFILE, VERIFIED_STATS } from '../data/portfolioData';

const HERO_STATS = [
  { label: 'Projects Built', value: `${VERIFIED_STATS.projectsCompleted}`, suffix: '+', icon: Code },
  { label: 'Internships', value: `${VERIFIED_STATS.internshipsCompleted}`, suffix: '', icon: Briefcase },
  { label: 'Certifications', value: `${VERIFIED_STATS.certificationsEarned}`, suffix: '', icon: Award },
  { label: 'Coding Problems', value: `${VERIFIED_STATS.codingProblemsSolved}`, suffix: '+', icon: GraduationCap },
];

const CORE_TECH_BADGES = [
  { name: 'Java', icon: FaJava, color: '#f97316' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#22c55e' },
  { name: 'React.js', icon: FaReact, color: '#38bdf8' },
  { name: 'Node.js', icon: FaNodeJs, color: '#4ade80' },
  { name: 'Express.js', icon: SiExpress, color: '#cbd5e1' },
  { name: 'REST APIs', icon: Plug, color: '#60a5fa' },
  { name: 'MySQL', icon: SiMysql, color: '#38bdf8' },
  { name: 'MongoDB', icon: SiMongodb, color: '#10b981' },
];

const PORTRAIT_LOGOS = [
  { name: 'Java', icon: FaJava, color: '#fb923c' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#f8fafc' },
  { name: 'React', icon: FaReact, color: '#38bdf8' },
  { name: 'Node.js', icon: FaNodeJs, color: '#4ade80' },
  { name: 'MongoDB', icon: SiMongodb, color: '#22c55e' },
  { name: 'JavaScript', icon: FaJs, color: '#facc15' },
];

const Home = () => {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.48,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.16, 1, 0.3, 1],
    },
  });

  const scrollToSection = (e, id) => {
    if (e) e.preventDefault();
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const socialItems = [
    { label: 'GitHub Profile', href: PROFILE.links.github, icon: <Github size={18} />, external: true },
    { label: 'LinkedIn Profile', href: PROFILE.links.linkedin, icon: <Linkedin size={18} />, external: true },
    { label: 'LeetCode Profile', href: PROFILE.links.leetcode, icon: <LeetCode size={18} />, external: true },
    { label: 'Send Email', href: `mailto:${PROFILE.email}`, icon: <Mail size={18} />, external: false },
  ];

  return (
    <section id="home" className="hero-section">
      {/* Subtle Animated Cyber Blue Grid */}
      <div className={`hero-animated-grid ${shouldReduceMotion ? 'no-anim' : ''}`} aria-hidden="true" />

      {/* Soft Ambient Cyan & Electric-Blue Glows */}
      <motion.div
        aria-hidden="true"
        className="hero-ambient-left"
        animate={shouldReduceMotion ? undefined : { opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="hero-ambient-right"
        animate={shouldReduceMotion ? undefined : { opacity: [0.6, 0.95, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="container hero-container">
        <div className="hero-layout-grid">
          {/* LEFT COLUMN */}
          <div className="hero-left">
            <motion.div {...fadeUp(0)} className="hero-availability-wrap">
              <span className="hero-availability-pill">
                <span className="hero-dot-wrap" aria-hidden="true">
                  <span className={`hero-dot-ping ${shouldReduceMotion ? 'no-anim' : ''}`} />
                  <span className="hero-dot-solid" />
                </span>
                <span>{PROFILE.availability}</span>
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.06)} className="hero-heading-group">
              <p className="hero-greeting">{PROFILE.greeting}</p>
              <h1 className="hero-title">
                <span className="hero-title-top">Java Full Stack</span>
                <span className="hero-title-accent">Developer</span>
              </h1>
              <div className="hero-tagline-row">
                <Shield size={18} className="hero-tagline-icon" aria-hidden="true" />
                <span className="hero-tagline-text">{PROFILE.tagline}</span>
              </div>
            </motion.div>

            <motion.p {...fadeUp(0.12)} className="hero-intro">
              B.Tech CSE (Cyber Security) student at{' '}
              <strong>Kakinada Institute of Engineering &amp; Technology (KIET)</strong>, focused on
              engineering secure, reliable full-stack applications with Java, Spring Boot, React.js,
              Node.js, Express.js, MySQL, and MongoDB.
            </motion.p>

            <motion.div {...fadeUp(0.18)} className="hero-actions">
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="hero-cta-primary"
              >
                <span>View Projects</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="hero-cta-secondary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            <motion.div {...fadeUp(0.24)} className="hero-tech-block">
              <span className="hero-mono-label">Core Technology Stack</span>
              <div className="hero-tech-list">
                {CORE_TECH_BADGES.map((tech) => {
                  const IconComp = tech.icon;
                  return (
                    <span key={tech.name} className="hero-tech-pill">
                      <IconComp size={13} style={{ color: tech.color, flexShrink: 0 }} aria-hidden="true" />
                      <span>{tech.name}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.3)} className="hero-social-row">
              <span className="hero-mono-label">Connect</span>
              <span className="hero-social-line" aria-hidden="true" />
              <div className="hero-social-links">
                {socialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="hero-social-btn"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: PROFILE SHOWCASE */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="hero-right"
          >
            <div className="hero-showcase-card">
              {/* Studio Portrait Panel with Deep Blue Backdrop & Cyan Ambient Glow */}
              <div className="hero-portrait-stage">
                <div className="hero-portrait-glow" aria-hidden="true" />
                <div className="hero-portrait-ring" aria-hidden="true" />
                <img
                  src={heroPortrait}
                  alt="Umesh Dunna — Java Full Stack Developer"
                  className="hero-portrait-img"
                />
                <div className="hero-portrait-bottom-fade" aria-hidden="true" />
              </div>

              {/* Existing Technology Logos Beneath Photograph */}
              <div className="hero-showcase-logos">
                {PORTRAIT_LOGOS.map((logo) => {
                  const LogoIcon = logo.icon;
                  return (
                    <span key={logo.name} className="hero-logo-chip" title={logo.name}>
                      <LogoIcon size={15} style={{ color: logo.color, flexShrink: 0 }} aria-hidden="true" />
                      <span>{logo.name}</span>
                    </span>
                  );
                })}
              </div>

              {/* Professional Information Panel */}
              <div className="hero-info-panel">
                <div className="hero-info-row">
                  <span className="hero-info-key">PRIMARY ROLE</span>
                  <span className="hero-info-val">Java Full Stack Developer</span>
                </div>
                <div className="hero-info-divider" aria-hidden="true" />
                <div className="hero-info-row">
                  <span className="hero-info-key">SPECIALIZATION</span>
                  <span className="hero-info-val">Cyber Security &amp; API Defense</span>
                </div>
                <div className="hero-info-divider" aria-hidden="true" />
                <div className="hero-info-row">
                  <span className="hero-info-key">ACADEMIC STANDING</span>
                  <span className="hero-info-val hero-info-accent">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    <span>{PROFILE.cgpa} / 10 CGPA (2023–2027)</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Achievement Statistics */}
        <motion.div {...fadeUp(0.36)} className="hero-stats-grid">
          {HERO_STATS.map((stat) => {
            const IconComp = stat.icon;
            return (
              <div key={stat.label} className="hero-stat-card">
                <div className="hero-stat-icon" aria-hidden="true">
                  <IconComp size={18} />
                </div>
                <div>
                  <div className="hero-stat-value">
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={(e) => scrollToSection(e, 'about')}
          aria-label="Scroll to About section"
          className="hero-scroll-btn"
        >
          <span className="hero-scroll-label">Scroll to explore</span>
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={17} style={{ color: '#38bdf8' }} />
          </motion.div>
        </button>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: calc(100vh - 64px);
          background: radial-gradient(ellipse 90% 60% at 50% 0%, #09142b 0%, #030712 65%, #02040a 100%);
          color: #f8fafc;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 2.5rem 0 2rem;
          overflow: hidden;
        }

        .hero-animated-grid {
          position: absolute;
          inset: -64px 0 0 0;
          background-image:
            linear-gradient(to right, rgba(56, 189, 248, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.055) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%);
          -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, black 35%, transparent 100%);
          animation: heroGridDrift 24s linear infinite;
          pointer-events: none;
          z-index: 0;
        }

        .hero-animated-grid.no-anim {
          animation: none;
        }

        @keyframes heroGridDrift {
          0% { background-position: 0 0; }
          100% { background-position: 56px 56px; }
        }

        .hero-ambient-left {
          position: absolute;
          top: -12%;
          left: 6%;
          width: 480px;
          height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(37, 99, 235, 0.16) 0%, rgba(14, 165, 233, 0.05) 48%, transparent 74%);
          filter: blur(70px);
          pointer-events: none;
          z-index: 0;
        }

        .hero-ambient-right {
          position: absolute;
          top: 8%;
          right: 6%;
          width: 460px;
          height: 460px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(37, 99, 235, 0.06) 50%, transparent 74%);
          filter: blur(75px);
          pointer-events: none;
          z-index: 0;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
        }

        .hero-layout-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
          gap: 3rem;
          align-items: center;
        }

        .hero-left {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          min-width: 0;
        }

        .hero-availability-wrap {
          display: inline-flex;
        }

        .hero-availability-pill {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 6px 14px;
          border-radius: 9999px;
          background: rgba(16, 185, 129, 0.09);
          border: 1px solid rgba(16, 185, 129, 0.28);
          font-size: 0.82rem;
          font-weight: 600;
          color: #a7f3d0;
          font-family: var(--font-inter);
        }

        .hero-dot-wrap {
          position: relative;
          display: inline-flex;
          width: 8px;
          height: 8px;
          flex-shrink: 0;
        }

        .hero-dot-ping {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: #10b981;
          opacity: 0.7;
          animation: heroPing 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .hero-dot-ping.no-anim {
          animation: none;
        }

        @keyframes heroPing {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        .hero-dot-solid {
          position: relative;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
        }

        .hero-heading-group {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .hero-greeting {
          font-size: clamp(1.05rem, 1.8vw, 1.26rem);
          font-weight: 500;
          color: #cbd5e1;
          margin: 0;
          font-family: var(--font-inter);
        }

        .hero-title {
          font-size: clamp(2.45rem, 4.9vw, 3.85rem);
          font-weight: 800;
          line-height: 1.06;
          margin: 0;
          letter-spacing: -0.03em;
          font-family: var(--font-display);
          display: flex;
          flex-direction: column;
        }

        .hero-title-top {
          color: #f8fafc;
        }

        .hero-title-accent {
          background: linear-gradient(135deg, #38bdf8 0%, #60a5fa 45%, #22d3ee 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          width: fit-content;
        }

        .hero-tagline-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 6px;
        }

        .hero-tagline-icon {
          color: #38bdf8;
          flex-shrink: 0;
        }

        .hero-tagline-text {
          font-size: clamp(0.98rem, 1.75vw, 1.14rem);
          font-weight: 600;
          color: #38bdf8;
          font-family: var(--font-inter);
        }

        .hero-intro {
          max-width: 590px;
          font-size: clamp(0.95rem, 1.45vw, 1.02rem);
          line-height: 1.7;
          color: #cbd5e1;
          font-family: var(--font-inter);
          margin: 0;
        }

        .hero-intro strong {
          color: #f8fafc;
          font-weight: 600;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          margin-top: 0.25rem;
        }

        .hero-cta-primary,
        .hero-cta-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 46px;
          padding: 0 24px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.92rem;
          font-family: var(--font-inter);
          text-decoration: none;
          transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .hero-cta-primary {
          background: linear-gradient(135deg, #2563eb 0%, #0284c7 60%, #0ea5e9 100%);
          color: #ffffff;
          box-shadow: 0 10px 26px -8px rgba(14, 165, 233, 0.55);
        }

        .hero-cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px -8px rgba(56, 189, 248, 0.65);
        }

        .hero-cta-secondary {
          background: rgba(15, 23, 42, 0.86);
          border: 1px solid rgba(56, 189, 248, 0.28);
          color: #f8fafc;
        }

        .hero-cta-secondary:hover {
          transform: translateY(-2px);
          border-color: rgba(56, 189, 248, 0.58);
          background: rgba(30, 41, 59, 0.92);
        }

        .hero-tech-block {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          margin-top: 0.15rem;
        }

        .hero-mono-label {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          font-weight: 600;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.9px;
        }

        .hero-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .hero-tech-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 12px;
          border-radius: 9px;
          background: rgba(11, 19, 38, 0.88);
          border: 1px solid rgba(56, 189, 248, 0.18);
          color: #e2e8f0;
          font-size: 0.8rem;
          font-weight: 500;
          font-family: var(--font-inter);
          transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
        }

        .hero-tech-pill:hover {
          transform: translateY(-2px);
          border-color: rgba(56, 189, 248, 0.48);
          background: rgba(15, 28, 56, 0.95);
        }

        .hero-social-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-top: 0.15rem;
        }

        .hero-social-line {
          width: 24px;
          height: 1px;
          background: rgba(148, 163, 184, 0.28);
        }

        .hero-social-links {
          display: flex;
          gap: 0.6rem;
        }

        .hero-social-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(15, 23, 42, 0.82);
          border: 1px solid rgba(148, 163, 184, 0.2);
          color: #cbd5e1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .hero-social-btn:hover {
          color: #38bdf8;
          border-color: rgba(56, 189, 248, 0.5);
          transform: translateY(-2px);
        }

        /* RIGHT COLUMN: PROFILE SHOWCASE PANEL */
        .hero-right {
          display: flex;
          justify-content: flex-end;
        }

        .hero-showcase-card {
          width: 100%;
          max-width: 440px;
          border-radius: 22px;
          background: linear-gradient(165deg, rgba(12, 23, 48, 0.96) 0%, rgba(7, 13, 28, 0.98) 100%);
          border: 1px solid rgba(56, 189, 248, 0.24);
          box-shadow: 0 28px 60px -20px rgba(0, 0, 0, 0.85), 0 0 40px -16px rgba(56, 189, 248, 0.22);
          overflow: hidden;
        }

        .hero-portrait-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 556 / 470;
          padding: 18px 18px 0;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          overflow: hidden;
          background: linear-gradient(180deg, rgba(14, 30, 66, 0.72) 0%, rgba(8, 16, 36, 0.92) 100%);
        }

        .hero-portrait-glow {
          position: absolute;
          top: 12%;
          left: 50%;
          transform: translateX(-50%);
          width: 82%;
          height: 82%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(37, 99, 235, 0.14) 50%, transparent 74%);
          filter: blur(28px);
          pointer-events: none;
          z-index: 0;
        }

        .hero-portrait-ring {
          position: absolute;
          top: 10%;
          left: 50%;
          transform: translateX(-50%);
          width: 72%;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          border: 1px solid rgba(56, 189, 248, 0.16);
          pointer-events: none;
          z-index: 0;
        }

        .hero-portrait-img {
          position: relative;
          z-index: 1;
          width: 92%;
          height: 100%;
          object-fit: contain;
          object-position: center bottom;
          display: block;
          filter: drop-shadow(0 12px 26px rgba(2, 132, 199, 0.22));
        }

        .hero-portrait-bottom-fade {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 44px;
          background: linear-gradient(to top, rgba(7, 13, 28, 0.98) 0%, transparent 100%);
          z-index: 2;
          pointer-events: none;
        }

        .hero-showcase-logos {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.85rem 1.15rem;
          background: rgba(6, 11, 24, 0.72);
          border-top: 1px solid rgba(56, 189, 248, 0.14);
          border-bottom: 1px solid rgba(56, 189, 248, 0.14);
        }

        .hero-logo-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 10px;
          border-radius: 8px;
          background: rgba(15, 23, 42, 0.86);
          border: 1px solid rgba(148, 163, 184, 0.18);
          color: #e2e8f0;
          font-family: var(--font-inter);
          font-size: 0.76rem;
          font-weight: 600;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }

        .hero-logo-chip:hover {
          border-color: rgba(56, 189, 248, 0.45);
          transform: translateY(-1px);
        }

        .hero-info-panel {
          padding: 1rem 1.25rem 1.15rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .hero-info-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.82rem;
        }

        .hero-info-divider {
          height: 1px;
          background: rgba(148, 163, 184, 0.1);
        }

        .hero-info-key {
          font-family: var(--font-mono);
          font-size: 0.69rem;
          font-weight: 600;
          color: #94a3b8;
          letter-spacing: 0.65px;
          flex-shrink: 0;
        }

        .hero-info-val {
          font-family: var(--font-inter);
          font-weight: 600;
          color: #f8fafc;
          text-align: right;
        }

        .hero-info-accent {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #38bdf8;
        }

        /* Achievement Statistics */
        .hero-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
          margin-top: 1.85rem;
          padding-top: 1.35rem;
          border-top: 1px solid rgba(56, 189, 248, 0.14);
        }

        .hero-stat-card {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          border-radius: 14px;
          background: rgba(10, 17, 34, 0.84);
          border: 1px solid rgba(56, 189, 248, 0.16);
          transition: border-color 0.2s ease, transform 0.2s ease;
        }

        .hero-stat-card:hover {
          border-color: rgba(56, 189, 248, 0.42);
          transform: translateY(-2px);
        }

        .hero-stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.26);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #38bdf8;
          flex-shrink: 0;
        }

        .hero-stat-value {
          font-size: 1.42rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.1;
          font-family: var(--font-display);
        }

        .hero-stat-label {
          font-size: 0.79rem;
          color: #94a3b8;
          font-family: var(--font-inter);
          margin-top: 2px;
        }

        .hero-scroll-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          margin: 1.75rem auto 0;
          cursor: pointer;
          opacity: 0.85;
          background: transparent;
          border: none;
        }

        .hero-scroll-label {
          font-size: 0.7rem;
          color: #94a3b8;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          font-family: var(--font-mono);
        }

        @media (max-width: 1060px) {
          .hero-layout-grid {
            grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
            gap: 2rem;
          }
        }

        @media (max-width: 920px) {
          .hero-layout-grid {
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          .hero-right {
            justify-content: flex-start;
          }
          .hero-showcase-card {
            max-width: 460px;
          }
          .hero-stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 560px) {
          .hero-section {
            padding: 2.25rem 0 2.25rem;
          }
          .hero-availability-pill {
            font-size: 0.74rem;
            padding: 5px 11px;
          }
          .hero-cta-primary,
          .hero-cta-secondary {
            flex: 1 1 180px;
          }
          .hero-info-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 2px;
          }
          .hero-info-val {
            text-align: left;
          }
          .hero-stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Home;
