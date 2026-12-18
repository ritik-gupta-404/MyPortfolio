import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import FloatingOrbsHero from './components/FloatingOrbsHero';
import ProjectModal from './components/ProjectModal';
import ResumeSheetModal from './components/ResumeSheetModal';
import {
  profileData,
  projectsData,
  experienceData,
  skillCategories,
  educationData,
  certificationsData,
} from './data/resumeData';

export default function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSkillFilter, setActiveSkillFilter] = useState('all');
  const [copiedField, setCopiedField] = useState('');

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      setCopiedField('');
    }
  };

  const navigateProject = (direction) => {
    if (activeProjectIndex === null) return;
    const total = projectsData.length;
    setActiveProjectIndex((activeProjectIndex + direction + total) % total);
  };

  const visibleSkillCategories =
    activeSkillFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeSkillFilter);

  return (
    <div className="app-shell">
      {/* Floating Modular Navigation */}
      <header className="top-bar">
        <a href="#top" className="brand-mark">
          <span className="brand-orb-mini" />
          <span>RITIK GUPTA</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#work" className="nav-link">Work</a>
          <a href="#experience" className="nav-link">Experience</a>
          <a href="#stack" className="nav-link">Stack</a>
          <a href="#credentials" className="nav-link">Credentials</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn-pill btn-pill-outline"
            onClick={() => setResumeOpen(true)}
          >
            <FileText size={14} />
            Resume
          </button>
          <a
            href={profileData.github}
            target="_blank"
            rel="noreferrer"
            className="btn-pill btn-pill-dark"
          >
            <Github size={14} />
            GitHub
          </a>
        </div>
      </header>

      <main id="top" className="bento-grid">
        {/* PANEL 1: Hero Bento Block (Angelo 3D Orbs + Gaspard Bold Typography) */}
        <section className="panel hero-panel col-8">
          <FloatingOrbsHero />

          <div className="hero-top">
            <span className="section-kicker">
              <span className="status-dot" />
              {profileData.availability}
            </span>
            <span className="location-chip">
              <MapPin size={13} />
              {profileData.location}
            </span>
          </div>

          <div className="hero-title-wrap">
            <h1 className="hero-display">
              {profileData.firstName} {profileData.lastName}
              <br />
              <span className="hero-serif-accent">full-stack</span> ENGINEER.
            </h1>
            <p className="hero-subtitle">{profileData.tagline}</p>
          </div>

          <div className="hero-cta-row">
            <a href="#work" className="btn-pill btn-pill-dark">
              <Sparkles size={14} />
              Explore Case Studies
            </a>
            <button
              type="button"
              className="btn-pill btn-pill-outline"
              onClick={() => setResumeOpen(true)}
            >
              <FileText size={14} />
              Interactive Resume
            </button>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill-outline"
            >
              <Linkedin size={14} />
              LinkedIn
            </a>
          </div>
        </section>

        {/* PANEL 2: Color-Blocked About + Metrics Panel */}
        <aside className="panel col-4" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span className="section-kicker">PROFILE SNAPSHOT</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '4px 9px',
                  borderRadius: '999px',
                  background: '#111113',
                  color: '#ffffff',
                }}
              >
                MCA (AI &amp; DS)
              </span>
            </div>
            <p style={{ fontSize: '0.91rem', lineHeight: 1.58, color: 'var(--ink-secondary)' }}>
              {profileData.summary}
            </p>
          </div>

          <div className="stat-grid-mini">
            {profileData.highlights.map((item) => (
              <div key={item.label} className="stat-tile">
                <div className="stat-value">{item.value}</div>
                <div className="stat-label">{item.label}</div>
                <div className="stat-detail">{item.detail}</div>
              </div>
            ))}
          </div>
        </aside>

        {/* Section Header: Selected Work */}
        <div id="work" className="panel section-header-panel col-12">
          <div>
            <span className="section-kicker">01 / SELECTED ENGINEERING WORK</span>
            <h2 className="section-title" style={{ marginTop: '6px' }}>
              Featured <span className="section-title-serif">Projects</span>
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--ink-secondary)',
            }}
          >
            Click any card to inspect architecture &amp; system design →
          </span>
        </div>

        {/* PANEL 3: 3 Modular Project Cards with Glossy 3D Spheres */}
        {projectsData.map((project, idx) => (
          <article
            key={project.id}
            className="panel panel-interactive project-card col-4"
            onClick={() => setActiveProjectIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveProjectIndex(idx);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Open case study for ${project.title}`}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span className="section-kicker" style={{ color: project.accentColor }}>
                  {project.index} • {project.category}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '4px 9px',
                    borderRadius: '999px',
                    background: project.accentBg,
                    color: project.accentColor,
                  }}
                >
                  {project.headlineMetric}
                </span>
              </div>

              {/* Angelo-inspired Glossy 3D Orb Visual Stage */}
              <div className="project-orb-preview">
                <div className="project-orb-preview-grid" />
                <div
                  className={`glass-orb orb-${project.orbVariant} project-orb-float`}
                  style={{ width: '88px', height: '88px', position: 'relative', zIndex: 2 }}
                />
                <div
                  className="glass-orb orb-pearl"
                  style={{
                    width: '32px',
                    height: '32px',
                    position: 'absolute',
                    right: '24%',
                    top: '22%',
                    zIndex: 1,
                  }}
                />
              </div>

              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.28rem',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {project.title}
              </h3>

              <p
                style={{
                  marginTop: '10px',
                  fontSize: '0.88rem',
                  lineHeight: 1.55,
                  color: 'var(--ink-secondary)',
                }}
              >
                {project.summary}
              </p>
            </div>

            <div style={{ marginTop: '18px' }}>
              <div className="tag-row" style={{ marginBottom: '14px' }}>
                {project.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 4 && (
                  <span className="tech-tag">+{project.techStack.length - 4}</span>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-subtle)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                }}
              >
                <span>OPEN ARCHITECTURE</span>
                <ArrowUpRight size={16} style={{ color: project.accentColor }} />
              </div>
            </div>
          </article>
        ))}

        {/* Section Header: Experience */}
        <div id="experience" className="panel section-header-panel col-12">
          <div>
            <span className="section-kicker">02 / INDUSTRY &amp; MENTORSHIP</span>
            <h2 className="section-title" style={{ marginTop: '6px' }}>
              Work <span className="section-title-serif">Experience</span>
            </h2>
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--ink-secondary)',
            }}
          >
            Internship → Full-Time Conversion &amp; Applied AI Training
          </span>
        </div>

        {/* PANEL 4: Experience Bento Cards */}
        {experienceData.map((exp) => (
          <section
            key={exp.id}
            className="panel panel-interactive col-6"
            style={{ borderTop: `5px solid ${exp.accent}` }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: exp.accent,
                  color: '#ffffff',
                }}
              >
                {exp.badge}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: 'var(--ink-muted)',
                }}
              >
                {exp.period}
              </span>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.35rem',
                letterSpacing: '-0.02em',
                marginTop: '14px',
              }}
            >
              {exp.role}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: exp.accent,
                marginTop: '4px',
              }}
            >
              {exp.organization} • {exp.location}
            </p>

            <ul className="exp-bullet-list" style={{ '--bullet-color': exp.accent }}>
              {exp.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </section>
        ))}

        {/* Section Header: Technical Stack */}
        <div id="stack" className="panel section-header-panel col-12">
          <div>
            <span className="section-kicker">03 / CORE CAPABILITIES</span>
            <h2 className="section-title" style={{ marginTop: '6px' }}>
              Technical <span className="section-title-serif">Arsenal</span>
            </h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter skills by category">
            <button
              type="button"
              className={`filter-pill ${activeSkillFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveSkillFilter('all')}
            >
              All ({skillCategories.length})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${activeSkillFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveSkillFilter(cat.id)}
              >
                {cat.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* PANEL 5: Filterable Skill Matrix */}
        {visibleSkillCategories.map((cat) => (
          <section
            key={cat.id}
            className={`panel panel-interactive ${activeSkillFilter === 'all' ? 'col-4' : 'col-12'}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span className="section-kicker" style={{ color: cat.accent }}>
                <Code2 size={14} />
                {cat.category}
              </span>
            </div>

            <div className="tag-row">
              {cat.items.map((skill) => (
                <span key={skill} className="tech-tag">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}

        {/* Filler highlight card when displaying 5 items in 3-col grid */}
        {activeSkillFilter === 'all' && (
          <section
            className="panel panel-color-dark col-4"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <span className="section-kicker" style={{ color: 'rgba(255,255,255,0.65)' }}>
                ENGINEERING MINDSET
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: '1.5rem',
                  lineHeight: 1.1,
                  marginTop: '12px',
                }}
              >
                Requirements → Schema →{' '}
                <span className="hero-serif-accent" style={{ color: '#ff7ec0' }}>
                  Production
                </span>
              </h3>
            </div>
            <p style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.55, marginTop: '14px' }}>
              Strong DSA foundation across Python, JavaScript, Java, C++, and PHP—focused on clean APIs, hybrid SQL/NoSQL persistence, and reliable shipping.
            </p>
          </section>
        )}

        {/* PANEL 6: Education & Certifications */}
        <section id="credentials" className="panel panel-interactive col-6">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <GraduationCap size={18} style={{ color: 'var(--accent-magenta)' }} />
            <span className="section-kicker">04 / EDUCATION</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {educationData.map((edu) => (
              <div
                key={edu.degree}
                style={{
                  padding: '16px',
                  borderRadius: '14px',
                  border: '1.5px solid var(--border-grid)',
                  background: 'var(--bg-canvas)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: edu.accent,
                    }}
                  >
                    {edu.period}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '3px 8px',
                      borderRadius: '999px',
                      background: '#ffffff',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {edu.score}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    marginTop: '8px',
                    lineHeight: 1.25,
                  }}
                >
                  {edu.degree}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel panel-interactive col-6">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Award size={18} style={{ color: 'var(--accent-cobalt)' }} />
            <span className="section-kicker">05 / CERTIFICATIONS &amp; ACHIEVEMENTS</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {certificationsData.map((cert) => (
              <div
                key={cert.title}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-canvas)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{cert.title}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{cert.issuer}</div>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    fontWeight: 700,
                    padding: '4px 9px',
                    borderRadius: '999px',
                    background: '#ffffff',
                    border: `1.5px solid ${cert.accent}`,
                    color: cert.accent,
                    flexShrink: 0,
                  }}
                >
                  {cert.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* PANEL 7: Color-Blocked Contact Bento Footer */}
        <footer
          id="contact"
          className="panel panel-color-magenta col-12"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
            background:
              'linear-gradient(135deg, #ff2e93 0%, #e11d74 52%, #2563eb 100%)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <span className="section-kicker" style={{ color: 'rgba(255,255,255,0.85)' }}>
                06 / LET&apos;S BUILD SOMETHING SCALABLE
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 900,
                  fontSize: 'clamp(1.9rem, 4vw, 3.2rem)',
                  lineHeight: 0.98,
                  letterSpacing: '-0.03em',
                  marginTop: '10px',
                }}
              >
                Ready to ship with your{' '}
                <span className="section-title-serif" style={{ color: '#ffffff' }}>
                  engineering team.
                </span>
              </h2>
            </div>

            <button
              type="button"
              className="btn-pill"
              onClick={() => setResumeOpen(true)}
              style={{
                background: '#ffffff',
                color: '#111113',
                border: '1.5px solid #111113',
              }}
            >
              <FileText size={15} />
              Open Printable Resume
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '12px',
            }}
          >
            <button
              type="button"
              onClick={() => handleCopy('email', profileData.email)}
              style={contactTileStyle}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                <Mail size={16} />
                {profileData.email}
              </span>
              <span style={copyBadgeStyle}>
                {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleCopy('phone', profileData.phone)}
              style={contactTileStyle}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                <Phone size={16} />
                {profileData.phone}
              </span>
              <span style={copyBadgeStyle}>
                {copiedField === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </span>
            </button>

            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              style={contactTileStyle}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                <Github size={16} />
                github.com/ritik-gupta-404
              </span>
              <ArrowUpRight size={16} />
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              style={contactTileStyle}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                <Linkedin size={16} />
                LinkedIn Profile
              </span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              paddingTop: '14px',
              borderTop: '1px solid rgba(255,255,255,0.28)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.88)',
            }}
          >
            <span>© {new Date().getFullYear()} RITIK GUPTA — SOFTWARE DEVELOPMENT ENGINEER</span>
            <span>PUNE, MAHARASHTRA • REACT + VITE</span>
          </div>
        </footer>
      </main>

      {/* Fluid Project Case-Study Modal */}
      <ProjectModal
        project={activeProjectIndex !== null ? projectsData[activeProjectIndex] : null}
        onClose={() => setActiveProjectIndex(null)}
        onNavigate={navigateProject}
      />

      {/* Interactive Print-Ready Resume Modal */}
      <ResumeSheetModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

const contactTileStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
  padding: '14px 16px',
  borderRadius: '14px',
  background: 'rgba(255, 255, 255, 0.94)',
  color: '#111113',
  border: '1.5px solid #111113',
  fontSize: '0.86rem',
  textAlign: 'left',
  transition: 'transform 0.2s ease',
};

const copyBadgeStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.68rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  padding: '4px 8px',
  borderRadius: '999px',
  background: '#efefeb',
};
