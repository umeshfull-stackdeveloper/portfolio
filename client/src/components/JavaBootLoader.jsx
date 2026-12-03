import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Check } from 'lucide-react';

const LOADING_PHASES = [
  { min: 0, max: 35, label: 'Initializing workspace' },
  { min: 36, max: 78, label: 'Loading portfolio & projects' },
  { min: 79, max: 99, label: 'Preparing interface' },
  { min: 100, max: 100, label: 'Ready' },
];

const JavaBootLoader = ({ onComplete, fadeOut }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isSkipped, setIsSkipped] = useState(false);
  const hasTriggeredComplete = useRef(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  }, []);

  const currentPhase = useMemo(() => {
    return (
      LOADING_PHASES.find((p) => progress >= p.min && progress <= p.max) ||
      LOADING_PHASES[LOADING_PHASES.length - 1]
    );
  }, [progress]);

  const triggerInstantSkip = useCallback(() => {
    if (hasTriggeredComplete.current) return;
    setIsSkipped(true);
    setProgress(100);
    setIsComplete(true);
    hasTriggeredComplete.current = true;
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.code === 'Space') {
        e.preventDefault();
        triggerInstantSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    if (prefersReducedMotion) {
      const timer = setTimeout(() => {
        triggerInstantSkip();
      }, 150);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    }

    const totalDuration = 1150;
    const startTime = performance.now();
    let animationFrameId;
    let holdTimer;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(1, elapsed / totalDuration);
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - t, 3);
      const currentPct = Math.min(100, Math.round(eased * 100));

      setProgress(currentPct);

      if (t < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setProgress(100);
        setIsComplete(true);
        holdTimer = setTimeout(() => {
          if (!hasTriggeredComplete.current) {
            hasTriggeredComplete.current = true;
            onComplete?.();
          }
        }, 220);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [onComplete, prefersReducedMotion, triggerInstantSkip]);

  return (
    <div
      className={`pro-loader-wrapper ${fadeOut ? 'is-exiting' : ''} ${isSkipped ? 'is-skipped' : ''}`}
      role="status"
      aria-label="Loading Umesh Dunna Portfolio"
      onClick={triggerInstantSkip}
    >
      {/* Subtle architectural background */}
      <div className="pro-loader-backdrop" aria-hidden="true">
        <div className="pro-loader-radial" />
        <div className="pro-loader-grid" />
      </div>

      {/* Centered Minimal Loader Card */}
      <div className="pro-loader-content" onClick={(e) => e.stopPropagation()}>
        {/* Refined Geometric Monogram */}
        <div className="pro-monogram-frame" aria-hidden="true">
          <svg
            className="pro-monogram-ring"
            viewBox="0 0 88 88"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="3"
              width="82"
              height="82"
              rx="20"
              stroke="rgba(56, 189, 248, 0.16)"
              strokeWidth="1.5"
            />
            <rect
              x="3"
              y="3"
              width="82"
              height="82"
              rx="20"
              stroke="url(#proMonogramStroke)"
              strokeWidth="2"
              strokeDasharray="312"
              strokeDashoffset={312 - (312 * progress) / 100}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.08s linear' }}
            />
            <defs>
              <linearGradient id="proMonogramStroke" x1="3" y1="3" x2="85" y2="85" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>
          <span className="pro-monogram-letters">UD</span>
        </div>

        {/* Clean Identity */}
        <div className="pro-loader-brand">
          <h1 className="pro-loader-name">Umesh Dunna</h1>
          <p className="pro-loader-role">
            Java Full Stack Developer <span className="pro-role-dot">•</span> Cyber Security
          </p>
        </div>

        {/* Precision Minimal Progress Bar */}
        <div className="pro-progress-section">
          <div className="pro-progress-track">
            <div
              className="pro-progress-bar"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="pro-progress-meta">
            <span className="pro-phase-label">
              {isComplete ? (
                <span className="pro-phase-done">
                  <Check size={13} strokeWidth={2.5} /> {currentPhase.label}
                </span>
              ) : (
                currentPhase.label
              )}
            </span>
            <span className="pro-percent-num">{progress}%</span>
          </div>
        </div>

        {/* Subtle Skip Action */}
        <button
          type="button"
          className="pro-skip-btn"
          onClick={triggerInstantSkip}
          aria-label="Skip intro animation"
        >
          Skip <kbd className="pro-skip-kbd">Esc</kbd>
        </button>
      </div>
    </div>
  );
};

export default JavaBootLoader;
