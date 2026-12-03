import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MapPin, Shield } from 'lucide-react';
import heroImg from '../assets/hero.jpg';

// Custom LeetCode SVG to ensure 100% path accuracy and zero bundler dependency issues
const LeetCodeIcon = ({ size = 18, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
    <path d="M16.102 17.93l-2.69 2.607c-.466.451-1.111.696-1.744.696a2.285 2.285 0 0 1-1.637-.677l-6.86-6.86a2.284 2.284 0 0 1-.007-3.23l2.533-2.52a.6.6 0 0 1 .844.004l5.907 5.912a.6.6 0 0 0 .852-.848l-5.9-5.9a2.284 2.284 0 0 1 .007-3.23l2.525-2.53a2.21 2.21 0 0 1 3.226-.007l6.866 6.87a2.284 2.284 0 0 1-.006 3.225l-2.607 2.607-.001.001zM4.53 11.23a.6.6 0 0 0-.419-.172.585.585 0 0 0-.424.18l-1.3 1.284a2.284 2.284 0 0 0-.006 3.23l3.66 3.66a2.284 2.284 0 0 0 3.224-.006l1.296-1.29a.6.6 0 0 0-.005-.852l-5.992-5.975-.038-.061z"/>
  </svg>
);

// High-fidelity vector QR Code SVG placeholder
const StylizedQRCode = () => (
  <svg viewBox="0 0 100 100" width="54" height="54" className="text-blue-500" style={{ color: '#3B82F6', filter: 'drop-shadow(0 0 6px rgba(59, 130, 246, 0.45))' }}>
    <rect x="0" y="0" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
    <rect x="6" y="6" width="16" height="16" rx="2" fill="currentColor" />
    
    <rect x="72" y="0" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
    <rect x="78" y="6" width="16" height="16" rx="2" fill="currentColor" />
    
    <rect x="0" y="72" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
    <rect x="6" y="78" width="16" height="16" rx="2" fill="currentColor" />

    <rect x="36" y="4" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.8" />
    <rect x="48" y="12" width="16" height="8" rx="1.5" fill="currentColor" opacity="0.95" />
    <rect x="36" y="20" width="12" height="8" rx="1.5" fill="currentColor" opacity="0.75" />
    <rect x="4" y="36" width="8" height="12" rx="1.5" fill="currentColor" opacity="0.8" />
    <rect x="20" y="40" width="16" height="8" rx="1.5" fill="currentColor" opacity="0.6" />
    
    <rect x="40" y="36" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="50" cy="46" r="4" fill="currentColor" />
    
    <rect x="76" y="36" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.85" />
    <rect x="68" y="48" width="12" height="8" rx="1.5" fill="currentColor" opacity="0.7" />
    
    <rect x="36" y="68" width="16" height="8" rx="1.5" fill="currentColor" opacity="0.95" />
    <rect x="40" y="80" width="24" height="8" rx="1.5" fill="currentColor" opacity="0.8" />
    
    <rect x="72" y="72" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.9" />
    <rect x="84" y="80" width="12" height="12" rx="2" fill="currentColor" />
  </svg>
);

// High-fidelity vector Barcode SVG for high-end ID card simulation
const StylizedBarcode = () => (
  <svg viewBox="0 0 100 24" width="80" height="16" style={{ color: 'rgba(255, 255, 255, 0.35)' }}>
    <rect x="0" y="0" width="2" height="24" fill="currentColor" />
    <rect x="4" y="0" width="1" height="24" fill="currentColor" />
    <rect x="7" y="0" width="3" height="24" fill="currentColor" />
    <rect x="12" y="0" width="1" height="24" fill="currentColor" />
    <rect x="15" y="0" width="4" height="24" fill="currentColor" />
    <rect x="21" y="0" width="2" height="24" fill="currentColor" />
    <rect x="25" y="0" width="1" height="24" fill="currentColor" />
    <rect x="28" y="0" width="3" height="24" fill="currentColor" />
    <rect x="33" y="0" width="1" height="24" fill="currentColor" />
    <rect x="36" y="0" width="2" height="24" fill="currentColor" />
    <rect x="40" y="0" width="4" height="24" fill="currentColor" />
    <rect x="46" y="0" width="1" height="24" fill="currentColor" />
    <rect x="49" y="0" width="3" height="24" fill="currentColor" />
    <rect x="54" y="0" width="2" height="24" fill="currentColor" />
    <rect x="58" y="0" width="1" height="24" fill="currentColor" />
    <rect x="61" y="0" width="4" height="24" fill="currentColor" />
    <rect x="67" y="0" width="2" height="24" fill="currentColor" />
    <rect x="71" y="0" width="1" height="24" fill="currentColor" />
    <rect x="74" y="0" width="3" height="24" fill="currentColor" />
    <rect x="79" y="0" width="1" height="24" fill="currentColor" />
    <rect x="82" y="0" width="2" height="24" fill="currentColor" />
    <rect x="86" y="0" width="4" height="24" fill="currentColor" />
    <rect x="92" y="0" width="1" height="24" fill="currentColor" />
    <rect x="95" y="0" width="3" height="24" fill="currentColor" />
    <rect x="99" y="0" width="1" height="24" fill="currentColor" />
  </svg>
);

// Magnetic Spring Pull Effect Wrapper Component
const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    // Magnetic pull: pulls element up to 38% towards the cursor coordinate
    setPosition({ x: distanceX * 0.38, y: distanceY * 0.38 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 180, damping: 12, mass: 0.1 }}
      style={{ display: 'inline-block', zIndex: 10 }}
    >
      {children}
    </motion.div>
  );
};

export default function IDCard({ isHanging = false }) {
  const cardRef = useRef(null);
  
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile viewport
  useEffect(() => {
    const checkViewport = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Framer Motion inputs for Cursor Coordinates (only used when NOT hanging in R3F)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Transform coordinates to 3D rotation angles with a maximum tilt of ±12°
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 90, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 90, damping: 18 });

  const handleMouseMove = (e) => {
    if (isHanging || isMobile || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const normX = (e.clientX - rect.left) / width - 0.5;
    const normY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(normX);
    y.set(normY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Tech chip items
  const techStack = ['Java', 'Spring Boot', 'React', 'Node.js', 'MySQL'];

  // Static structure style configuration
  const cardStyle = {
    width: '380px', // Uniform footprint for WebGL container sizing (oversized!)
    borderRadius: '28px',
    padding: '1px',
    background: isHovered
      ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.7) 0%, rgba(168, 85, 247, 0.6) 50%, rgba(34, 211, 238, 0.7) 100%)'
      : 'linear-gradient(135deg, rgba(59, 130, 246, 0.35) 0%, rgba(255, 255, 255, 0.04) 50%, rgba(168, 85, 247, 0.25) 100%)',
    boxShadow: isHovered
      ? '0 35px 80px -15px rgba(59, 130, 246, 0.42), 0 0 50px -10px rgba(168, 85, 247, 0.3), 0 20px 40px -5px rgba(0, 0, 0, 0.6)'
      : '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px -10px rgba(59, 130, 246, 0.05)',
    transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
    transform: isHovered ? 'scale(1.05)' : 'scale(1.0)',
    position: 'relative',
    cursor: 'pointer',
  };

  const bodyContent = (
    <div className="card-glass" style={{
      borderRadius: '27px',
      padding: '20px 22px 22px 22px',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      position: 'relative',
      zIndex: 3,
      overflow: 'hidden',
    }}>
      {/* 1. Lanyard cut-out slot notch (only displays when hanging in 3D scene) */}
      {isHanging && (
        <div style={{
          width: '45px',
          height: '10px',
          borderRadius: '5px',
          backgroundColor: '#09090b',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.85)',
          margin: '0 auto 14px auto',
        }} />
      )}

      {/* 2. Top Header Block: Corporate Branding, Micro NFC chip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        {/* Company Branding logo placeholder */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <Shield size={14} style={{ color: '#3B82F6', filter: 'drop-shadow(0 0 4px rgba(59, 130, 246, 0.5))' }} />
          <span className="font-sora" style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.8px', color: '#ffffff' }}>
            SEC<span style={{ color: '#3B82F6' }}>OPS</span>
          </span>
        </div>

        {/* Realistic EMV Gold metallic NFC micro chip */}
        <div style={{
          width: '32px',
          height: '22px',
          borderRadius: '4px',
          background: 'linear-gradient(135deg, #ffd700 0%, #d4af37 40%, #aa7c11 60%, #ffd700 100%)',
          border: '0.5px solid rgba(0,0,0,0.22)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Micro-grid contact lines */}
          <div style={{ position: 'absolute', inset: '3px', border: '0.5px solid rgba(0,0,0,0.18)', borderRadius: '2.5px' }} />
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '0.5px', backgroundColor: 'rgba(0,0,0,0.18)' }} />
          <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '0.5px', backgroundColor: 'rgba(0,0,0,0.18)' }} />
          <div style={{ position: 'absolute', left: '25%', top: 0, bottom: 0, width: '0.5px', backgroundColor: 'rgba(0,0,0,0.18)' }} />
          <div style={{ position: 'absolute', left: '75%', top: 0, bottom: 0, width: '0.5px', backgroundColor: 'rgba(0,0,0,0.18)' }} />
        </div>
      </div>

      {/* 3. Large Portrait Photo (Occupies 65-70% of Card area height) */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '355px', // Increased height to make it occupy approx 70%
        borderRadius: '20px',
        padding: '1.5px',
        background: isHovered
          ? 'linear-gradient(135deg, #3B82F6 0%, #A855F7 50%, #22C55E 100%)'
          : 'linear-gradient(135deg, rgba(59, 130, 246, 0.4) 0%, rgba(255, 255, 255, 0.03) 50%, rgba(168, 85, 247, 0.25) 100%)',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.45)',
        transition: 'background 0.5s ease',
        overflow: 'hidden',
        zIndex: 2,
      }}>
        <div style={{ width: '100%', height: '100%', overflow: 'hidden', borderRadius: '19px', position: 'relative' }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, transparent 70%)',
            zIndex: 1,
            pointerEvents: 'none',
          }} />

          <motion.img
            src={heroImg}
            alt="Umesh Dunna"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* 4. Access Card Bottom Details */}
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        
        {/* Name / Green Pulse indicator & Open To Work Badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2 className="font-sora" style={{ fontSize: '1.38rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px' }}>
              Umesh Dunna
            </h2>
            <span style={{
              display: 'inline-block',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#22c55e',
              animation: 'pulseGreenDot 2s infinite',
              boxShadow: '0 0 8px rgba(34, 197, 94, 0.7)'
            }} />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(34, 197, 94, 0.07)',
            border: '1px solid rgba(34, 197, 94, 0.2)',
            padding: '2px 8px',
            borderRadius: '10px',
          }}>
            <span className="font-inter" style={{ color: '#22c55e', fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              🟢 Open to Work
            </span>
          </div>
        </div>

        {/* Role & Specialization */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="font-inter" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#3B82F6', letterSpacing: '0.3px' }}>
            Java Full Stack Developer
          </span>
          <span className="font-mono" style={{ fontSize: '0.7rem', color: '#A855F7', fontWeight: 700, letterSpacing: '0.5px' }}>
            Cyber Security
          </span>
        </div>

        {/* Location & Department */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255, 255, 255, 0.5)' }}>
            <MapPin size={12} style={{ color: 'rgba(255, 255, 255, 0.5)' }} />
            <span className="font-inter" style={{ fontSize: '0.72rem', fontWeight: 500 }}>
              Andhra Pradesh, India
            </span>
          </div>
          <span className="font-mono" style={{ fontSize: '0.68rem', color: 'rgba(255, 255, 255, 0.45)', fontWeight: 600 }}>
            Software Engineering
          </span>
        </div>

        {/* Technology Chips Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '3px' }}>
          {techStack.map((tech) => (
            <div
              key={tech}
              className="tech-chip-glow font-mono"
              style={{
                fontSize: '0.68rem',
                fontWeight: 600,
                color: '#e2e8f0',
                padding: '2.5px 7px',
                borderRadius: '6px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                cursor: 'pointer',
              }}
            >
              {tech}
            </div>
          ))}
        </div>

        {/* Barcode / Corporate QR Code Footer Section */}
        <div style={{
          marginTop: '6px',
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          paddingTop: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <StylizedBarcode />
            <span className="font-mono" style={{ fontSize: '0.54rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'rgba(255, 255, 255, 0.25)' }}>
              EMP-2026-001
            </span>
          </div>

          <div style={{
            padding: '4px',
            borderRadius: '8px',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}>
            <StylizedQRCode />
          </div>
        </div>

      </div>

    </div>
  );

  const socialRow = (
    <div style={{
      position: 'absolute',
      left: '20px',
      right: '20px',
      bottom: '-28px',
      display: 'flex',
      justifyContent: 'center',
      gap: '12px',
      zIndex: 10,
    }}>
      {[
        { icon: <FaGithub size={16} />, url: 'https://github.com/umeshfull-stackdeveloper?tab=repositories', label: 'GitHub' },
        { icon: <FaLinkedin size={16} />, url: 'https://www.linkedin.com/in/umesh-dunna-cybersecurity', label: 'LinkedIn' },
        { icon: <LeetCodeIcon size={16} />, url: 'https://leetcode.com/u/y7fu876MhX/', label: 'LeetCode' }
      ].map((social) => (
        <Magnetic key={social.label}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} Profile`}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35), 0 0 15px rgba(59, 130, 246, 0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255, 255, 255, 0.8)',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#3B82F6';
              e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(59, 130, 246, 0.25), 0 0 15px rgba(59, 130, 246, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.35), 0 0 15px rgba(59, 130, 246, 0.05)';
            }}
          >
            {social.icon}
          </a>
        </Magnetic>
      ))}
    </div>
  );

  // If hanging in WebGL Canvas, return static content (WebGL handles all rotations/translations)
  if (isHanging) {
    return (
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          ...cardStyle,
          transform: 'none',
          boxShadow: isHovered
            ? '0 15px 30px rgba(0, 0, 0, 0.6), 0 0 30px rgba(59, 130, 246, 0.15)'
            : '0 10px 20px rgba(0, 0, 0, 0.5)',
        }}
      >
        {bodyContent}
        {socialRow}
      </div>
    );
  }

  // Fallback layout when rendered directly in standard DOM
  return (
    <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{
        position: 'absolute',
        width: '450px',
        height: '450px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(168, 85, 247, 0.12) 50%, transparent 75%)',
        filter: 'blur(60px)',
        zIndex: 1,
        pointerEvents: 'none',
        transition: 'transform 0.5s ease',
        transform: isHovered ? 'scale(1.2) translate3d(0,0,0)' : 'scale(1.0) translate3d(0,0,0)',
      }} />

      <motion.div
        style={{
          zIndex: 5,
          width: '100%',
          maxWidth: '370px',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div style={{ perspective: 2000, width: '100%' }}>
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            style={{
              ...cardStyle,
              rotateX: isMobile ? 0 : rotateX,
              rotateY: isMobile ? 0 : rotateY,
              transformStyle: 'preserve-3d',
            }}
          >
            {bodyContent}
            {socialRow}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
