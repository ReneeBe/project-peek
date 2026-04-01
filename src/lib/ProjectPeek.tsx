import { useEffect, useRef } from 'react';
import type { PeekProject } from './types';

export interface ProjectPeekProps {
  project: PeekProject | null;
  onClose: () => void;
}

const s = {
  overlay: {
    position: 'fixed' as const,
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px',
    zIndex: 50,
    animation: 'ppFadeIn 0.15s ease',
  },
  card: {
    backgroundColor: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '16px',
    padding: '24px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.6)',
    animation: 'ppSlideUp 0.2s ease',
    position: 'relative' as const,
  },
  closeBtn: {
    position: 'absolute' as const,
    top: '16px',
    right: '16px',
    background: 'none',
    border: 'none',
    color: '#71717a',
    cursor: 'pointer',
    fontSize: '18px',
    lineHeight: 1,
    padding: '4px',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: '18px',
    fontWeight: 600,
    color: '#f4f4f5',
    margin: '0 0 10px',
    paddingRight: '24px',
    fontFamily: 'system-ui, sans-serif',
  },
  description: {
    fontSize: '14px',
    color: '#a1a1aa',
    lineHeight: 1.6,
    margin: '0 0 20px',
    fontFamily: 'system-ui, sans-serif',
  },
  links: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '8px',
  },
  link: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 500,
    textDecoration: 'none',
    fontFamily: 'system-ui, sans-serif',
    transition: 'opacity 0.15s',
  },
  demoLink: {
    backgroundColor: '#7c3aed',
    color: '#fff',
  },
  repoLink: {
    backgroundColor: '#27272a',
    color: '#d4d4d8',
    border: '1px solid #3f3f46',
  },
  blogLink: {
    backgroundColor: '#27272a',
    color: '#d4d4d8',
    border: '1px solid #3f3f46',
  },
};

const css = `
@keyframes ppFadeIn { from { opacity: 0 } to { opacity: 1 } }
@keyframes ppSlideUp { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: translateY(0) } }
`;

export function ProjectPeek({ project, onClose }: ProjectPeekProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  return (
    <>
      <style>{css}</style>
      <div
        ref={overlayRef}
        style={s.overlay}
        onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <div style={s.card}>
          <button style={s.closeBtn} onClick={onClose} aria-label="Close">✕</button>

          <h2 style={s.title}>{project.title}</h2>

          {project.description && (
            <p style={s.description}>{project.description}</p>
          )}

          <div style={s.links}>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...s.link, ...s.demoLink }}
              >
                ↗ Live demo
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...s.link, ...s.repoLink }}
              >
                ⌥ GitHub
              </a>
            )}
            {project.blogUrl && (
              <a
                href={project.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ ...s.link, ...s.blogLink }}
              >
                ✦ Blog post
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
