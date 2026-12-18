import React, { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight, Layers, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '20px',
          }}
        >
          <div>
            <span
              className="section-kicker"
              style={{ color: project.accentColor, marginBottom: '8px' }}
            >
              CASE STUDY {project.index} • {project.category}
            </span>
            <h2
              id="project-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: 'clamp(1.5rem, 3vw, 2.15rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
              }}
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="btn-pill btn-pill-outline"
            style={{ padding: '8px 12px', flexShrink: 0 }}
          >
            <X size={16} />
            Close
          </button>
        </div>

        {/* Visual Architecture Strip */}
        <div
          style={{
            padding: '20px',
            borderRadius: '16px',
            border: '1.5px solid var(--border-grid)',
            background: project.accentBg,
            marginBottom: '22px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            <Layers size={15} />
            System Architecture & Data Flow
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '12px',
            }}
          >
            {project.architectureNodes.map((node) => (
              <div
                key={node.layer}
                style={{
                  background: '#ffffff',
                  border: '1.5px solid var(--border-grid)',
                  borderRadius: '12px',
                  padding: '14px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    color: project.accentColor,
                    textTransform: 'uppercase',
                  }}
                >
                  {node.layer}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '0.98rem',
                    marginTop: '4px',
                  }}
                >
                  {node.tech}
                </div>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--ink-secondary)',
                    marginTop: '5px',
                    lineHeight: 1.4,
                  }}
                >
                  {node.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Highlights */}
        <div style={{ marginBottom: '22px' }}>
          <h3
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              marginBottom: '12px',
            }}
          >
            Key Engineering Contributions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {project.highlights.map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  fontSize: '0.94rem',
                  lineHeight: 1.55,
                  color: 'var(--ink-secondary)',
                }}
              >
                <CheckCircle2
                  size={17}
                  style={{ color: project.accentColor, flexShrink: 0, marginTop: '3px' }}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div style={{ marginBottom: '24px' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--ink-muted)',
              marginBottom: '10px',
            }}
          >
            Technology Stack
          </div>
          <div className="tag-row">
            {project.techStack.map((tech) => (
              <span key={tech} className="tech-tag tech-tag-dark">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer Nav */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '16px',
            borderTop: '1.5px solid var(--border-subtle)',
          }}
        >
          <button
            type="button"
            className="btn-pill btn-pill-outline"
            onClick={() => onNavigate(-1)}
          >
            <ArrowLeft size={14} />
            Previous Project
          </button>
          <button
            type="button"
            className="btn-pill btn-pill-dark"
            onClick={() => onNavigate(1)}
          >
            Next Project
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
