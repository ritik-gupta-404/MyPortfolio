import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import {
  profileData,
  skillCategories,
  experienceData,
  projectsData,
  educationData,
  certificationsData,
} from '../data/resumeData';

export default function ResumeSheetModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Printable Resume View"
      onClick={onClose}
    >
      <div
        className="modal-card printable-resume"
        style={{ maxWidth: '860px', padding: '36px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="no-print"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '22px',
            paddingBottom: '14px',
            borderBottom: '1.5px solid var(--border-subtle)',
          }}
        >
          <span className="section-kicker">INTERACTIVE RESUME SHEET</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="btn-pill btn-pill-dark"
              onClick={() => window.print()}
            >
              <Printer size={14} />
              Print / Save PDF
            </button>
            <button
              type="button"
              className="btn-pill btn-pill-outline"
              onClick={onClose}
            >
              <X size={14} />
              Close
            </button>
          </div>
        </div>

        {/* Resume Header */}
        <header style={{ borderBottom: '2px solid #111113', paddingBottom: '14px', marginBottom: '18px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: '2rem',
              letterSpacing: '-0.02em',
            }}
          >
            {profileData.name.toUpperCase()}
          </h1>
          <p style={{ fontWeight: 700, fontSize: '1rem', marginTop: '2px', color: 'var(--accent-cobalt)' }}>
            {profileData.role}
          </p>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '6px' }}>
            {profileData.location} &nbsp;|&nbsp; {profileData.phone} &nbsp;|&nbsp; {profileData.email}
            <br />
            LinkedIn: linkedin.com/in/ritik-gupta-b5b536260 &nbsp;|&nbsp; GitHub: github.com/ritik-gupta-404
          </p>
        </header>

        {/* Summary */}
        <section style={{ marginBottom: '18px' }}>
          <h2 style={resumeSectionHeading}>Professional Summary</h2>
          <p style={{ fontSize: '0.86rem', lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
            {profileData.summary}
          </p>
        </section>

        {/* Skills */}
        <section style={{ marginBottom: '18px' }}>
          <h2 style={resumeSectionHeading}>Technical Skills</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {skillCategories.map((cat) => (
              <div key={cat.id} style={{ fontSize: '0.84rem', lineHeight: 1.45 }}>
                <strong>{cat.category}:</strong>{' '}
                <span style={{ color: 'var(--ink-secondary)' }}>{cat.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section style={{ marginBottom: '18px' }}>
          <h2 style={resumeSectionHeading}>Work Experience</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {experienceData.map((exp) => (
              <div key={exp.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
                  <span>
                    {exp.role} — {exp.organization}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>{exp.period}</span>
                </div>
                <ul style={{ marginTop: '4px', paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.48 }}>
                  {exp.bullets.map((b) => (
                    <li key={b} style={{ marginBottom: '3px' }}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section style={{ marginBottom: '18px' }}>
          <h2 style={resumeSectionHeading}>Full-Stack & E-Commerce Projects</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {projectsData.map((proj) => (
              <div key={proj.id}>
                <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{proj.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: '4px' }}>
                  Tech Stack: {proj.techStack.join(', ')}
                </div>
                <ul style={{ paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.48 }}>
                  {proj.highlights.map((h) => (
                    <li key={h} style={{ marginBottom: '3px' }}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section style={{ marginBottom: '18px' }}>
          <h2 style={resumeSectionHeading}>Education</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {educationData.map((edu) => (
              <div key={edu.degree} style={{ fontSize: '0.84rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>{edu.degree}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>{edu.period}</span>
                </div>
                <div style={{ color: 'var(--ink-secondary)' }}>
                  {edu.institution} • {edu.score}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 style={resumeSectionHeading}>Certifications & Achievements</h2>
          <ul style={{ paddingLeft: '18px', fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
            {certificationsData.map((cert) => (
              <li key={cert.title}>
                <strong>{cert.title}</strong> ({cert.issuer})
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

const resumeSectionHeading = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.74rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: '#111113',
  borderBottom: '1px solid rgba(17,17,19,0.2)',
  paddingBottom: '4px',
  marginBottom: '8px',
};
