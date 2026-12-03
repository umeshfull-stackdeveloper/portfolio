import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, Code, GraduationCap } from 'lucide-react';
import { VERIFIED_STATS } from '../data/portfolioData';

const CountUp = ({ target, duration = 1600, suffix = '' }) => {
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const currentRef = countRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (entry.target) observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (currentRef) observer.observe(currentRef);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!isVisible || shouldReduceMotion || isNaN(target) || target === 0) return undefined;

    let startTime = null;
    let animationFrameId = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easedProgress * target));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, target, duration, shouldReduceMotion]);

  const displayedCount = shouldReduceMotion || isNaN(target) || target === 0 ? target : count;

  return <span ref={countRef}>{displayedCount}{suffix}</span>;
};

const Achievements = () => {
  const shouldReduceMotion = useReducedMotion();

  const stats = [
    {
      number: VERIFIED_STATS.projectsCompleted,
      suffix: '+',
      title: 'Projects Completed',
      desc: 'Full-stack, Java, and web application projects.',
      icon: <Code size={28} />,
    },
    {
      number: VERIFIED_STATS.internshipsCompleted,
      suffix: '',
      title: 'Internships Completed',
      desc: 'Verified software and technical training internships.',
      icon: <Briefcase size={28} />,
    },
    {
      number: VERIFIED_STATS.certificationsEarned,
      suffix: '',
      title: 'Certifications Earned',
      desc: 'Qualcomm, NPTEL (IIT Madras), Oracle, Deloitte (Forage), TCS iON, and EduSkills.',
      icon: <Award size={28} />,
    },
    {
      number: VERIFIED_STATS.codingProblemsSolved,
      suffix: '+',
      title: 'Coding Problems Solved',
      desc: 'Consistent DSA practice across LeetCode & HackerRank.',
      icon: <GraduationCap size={28} />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section id="achievements" style={{ backgroundColor: 'var(--bg-secondary)', transition: 'background-color var(--transition-normal)' }}>
      <div className="container">
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Verified Snapshot</span>
        </div>

        <h2 className="section-title">Key Milestones</h2>
        <p className="section-subtitle">
          A verified snapshot of my projects, internships, certifications, and problem-solving consistency.
        </p>

        <motion.div
          className="milestones-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.title}
              className="milestone-card"
              variants={cardVariants}
            >
              <div className="milestone-icon-wrap" aria-hidden="true">
                {stat.icon}
              </div>

              <div className="milestone-number">
                <CountUp target={stat.number} suffix={stat.suffix} />
              </div>

              <h3 className="milestone-title">{stat.title}</h3>
              <p className="milestone-desc">{stat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
