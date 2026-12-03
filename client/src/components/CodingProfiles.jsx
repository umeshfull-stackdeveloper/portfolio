import { useState, useEffect } from 'react';
import { Github, Linkedin, LeetCode } from './BrandIcons';
import { ExternalLink, Trophy } from 'lucide-react';
import { PROFILE, VERIFIED_STATS } from '../data/portfolioData';

const HackerRankIcon = ({ size = 24, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" {...props}>
    <path d="M12 0a12 12 0 0 0-12 12 12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.54 16.48H13.6v-3.79c0-.49-.4-.88-.88-.88h-1.44c-.49 0-.88.39-.88.88v3.79H6.46V7.52H10.4v3.79c0 .49.39.88.88.88h1.44c.48 0 .88-.39.88-.88V7.52h3.94v8.96z" />
  </svg>
);

const CodingProfiles = () => {
  const [gitHubStats, setGitHubStats] = useState({
    repos: `${VERIFIED_STATS.projectsCompleted}+`,
    followers: '12',
    following: '15',
  });
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    const fetchGitHub = async () => {
      try {
        const res = await fetch('https://api.github.com/users/umeshfull-stackdeveloper');
        if (!res.ok) return;
        const json = await res.json();
        if (json && json.public_repos !== undefined) {
          setGitHubStats({
            repos: json.public_repos.toString(),
            followers: json.followers.toString(),
            following: json.following.toString(),
          });
        }
      } catch (err) {
        console.warn('Failed to fetch dynamic GitHub statistics. Using fallbacks.', err.message);
      }
    };

    const timer = setTimeout(fetchGitHub, 100);
    return () => clearTimeout(timer);
  }, []);

  const profiles = [
    {
      name: 'GitHub',
      subtitle: '@umeshfull-stackdeveloper',
      icon: <Github size={30} />,
      url: PROFILE.links.githubRepos,
      color: '#0f172a',
      borderAccent: 'rgba(56, 189, 248, 0.35)',
      textColor: '#ffffff',
      stats: [
        { label: 'Public Repos', value: gitHubStats.repos },
        { label: 'Followers', value: gitHubStats.followers },
        { label: 'Following', value: gitHubStats.following },
      ],
      showChart: true,
    },
    {
      name: 'LinkedIn',
      subtitle: 'umesh-dunna-cybersecurity',
      icon: <Linkedin size={30} />,
      url: PROFILE.links.linkedin,
      color: '#0077b5',
      textColor: '#ffffff',
      stats: [
        { label: 'Connections', value: VERIFIED_STATS.linkedinConnections },
        { label: 'Primary Role', value: 'Java Full Stack' },
        { label: 'Specialization', value: 'Cyber Security' },
      ],
      showChart: false,
    },
    {
      name: 'LeetCode',
      subtitle: '@y7fu876MhX',
      icon: <LeetCode size={30} />,
      url: PROFILE.links.leetcode,
      color: '#ffa116',
      textColor: '#000000',
      stats: [
        { label: 'Problems Solved', value: VERIFIED_STATS.leetcodeSolved },
        { label: 'Global Rank', value: VERIFIED_STATS.leetcodeRank },
        { label: 'Primary Lang', value: 'Java (DSA)' },
      ],
      showChart: false,
    },
    {
      name: 'HackerRank',
      subtitle: '@dunnaumesh2006',
      icon: <HackerRankIcon size={30} />,
      url: PROFILE.links.hackerrank,
      color: '#2ec866',
      textColor: '#ffffff',
      stats: [
        { label: 'Java Badge', value: '5 Stars' },
        { label: 'Problem Solving', value: '5 Stars' },
        { label: 'SQL Badge', value: '4 Stars' },
      ],
      showChart: false,
    },
  ];

  return (
    <section id="profiles" style={{ backgroundColor: 'var(--bg-primary)', transition: 'background-color var(--transition-normal)' }}>
      <div className="container">
        <div className="about-badge-wrap">
          <span className="about-cyber-badge">Developer Footprint</span>
        </div>

        <h2 className="section-title">Coding &amp; Developer Profiles</h2>
        <p className="section-subtitle">
          Verified coding platforms, GitHub contributions, and algorithmic problem-solving progress ({VERIFIED_STATS.codingProblemsSolved}+ problems solved across platforms).
        </p>

        {/* Summary Highlight Strip */}
        <div
          className="card"
          style={{
            marginBottom: '2.25rem',
            padding: '1.25rem 1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            borderColor: 'rgba(var(--accent-rgb), 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              backgroundColor: 'rgba(var(--accent-rgb), 0.12)',
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Trophy size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Problem-Solving Achievements</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0 }}>
                {VERIFIED_STATS.leetcodeSolved} problems solved on LeetCode ({VERIFIED_STATS.leetcodeRank}) + 5-Star Java &amp; Problem Solving and 4-Star SQL on HackerRank ({VERIFIED_STATS.codingProblemsSolved}+ total across platforms).
              </p>
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ gap: '2rem', alignItems: 'stretch' }}>
          {profiles.map((profile) => (
            <article
              key={profile.name}
              className="card glow-box-indigo"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.35rem',
                border: '1px solid var(--border-color)',
                padding: '1.85rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    backgroundColor: profile.color,
                    color: profile.textColor,
                    border: profile.borderAccent ? `1px solid ${profile.borderAccent}` : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px -5px rgba(0, 0, 0, 0.2)',
                  }}>
                    {profile.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{profile.name}</h3>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {profile.subtitle}
                    </span>
                  </div>
                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  style={{
                    padding: '0.45rem 1rem',
                    fontSize: '0.85rem',
                    borderRadius: '10px',
                  }}
                >
                  Visit <ExternalLink size={14} />
                </a>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                backgroundColor: 'var(--bg-tertiary)',
                padding: '1.15rem',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
              }}>
                {profile.stats.map((stat) => (
                  <div key={stat.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', textAlign: 'center' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                    }}>
                      {stat.label}
                    </span>
                    <span style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                    }}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              {profile.showChart && (
                <div style={{ marginTop: '0.25rem' }}>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    GitHub Contributions
                  </span>
                  {chartFailed ? (
                    <div style={{
                      padding: '1rem',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'var(--bg-tertiary)',
                      fontSize: '0.84rem',
                      color: 'var(--text-secondary)',
                      textAlign: 'center',
                    }}>
                      View live contribution activity directly on{' '}
                      <a
                        href={PROFILE.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--accent)', fontWeight: 600 }}
                      >
                        GitHub (@umeshfull-stackdeveloper)
                      </a>.
                    </div>
                  ) : (
                    <img
                      src="https://ghchart.rshah.org/38bdf8/umeshfull-stackdeveloper"
                      alt="Umesh Dunna GitHub Contributions Calendar"
                      loading="lazy"
                      onError={() => setChartFailed(true)}
                      style={{
                        width: '100%',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-tertiary)',
                        padding: '8px',
                        border: '1px solid var(--border-color)',
                      }}
                    />
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
