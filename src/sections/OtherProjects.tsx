'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { otherProjects, ProjectData, ProjectCategory } from '@/data/projects';
import ProjectModal from '@/components/ProjectModal';

type FilterKey = 'all' | ProjectCategory;

export default function OtherProjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const filtered = filter === 'all' ? otherProjects : otherProjects.filter((p) => p.category === filter);

  const filters: { key: FilterKey; label: Record<'id' | 'en', string> }[] = [
    { key: 'all', label: translations.projects.filter_all },
    { key: 'web', label: translations.projects.filter_web },
    { key: 'ai-automation', label: translations.projects.filter_ai },
    { key: 'ui-ux', label: translations.projects.filter_design },
  ];

  const anim = (delay: number) =>
    prefersReduced ? {} : {
      initial: { opacity: 0, y: 24 } as const,
      animate: isInView ? ({ opacity: 1, y: 0 } as const) : {},
      transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
    };

  return (
    <section className="section" ref={ref}>
      <motion.div {...anim(0)} style={{ marginBottom: 48 }}>
        <p className="section-label">{t(translations.projects.other_label)}</p>
        <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
          {t(translations.projects.other_title)}
        </h2>
      </motion.div>

      {/* Filters */}
      <motion.div {...anim(0.1)} style={{ display: 'flex', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            style={{
              padding: '8px 24px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.875rem',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 800,
              cursor: 'pointer',
              border: '2px solid var(--border-strong)',
              background: filter === f.key ? 'var(--primary-brand)' : 'var(--bg-elevated)',
              color: filter === f.key ? '#111' : 'var(--text-primary)',
              boxShadow: filter === f.key ? 'none' : '2px 2px 0px 0px var(--shadow-color)',
              transform: filter === f.key ? 'translate(2px, 2px)' : 'none',
              transition: 'all 0.15s ease',
              textTransform: 'uppercase'
            }}
          >
            {t(f.label)}
          </button>
        ))}
      </motion.div>

      {/* Project cards — 2 columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 20 }} className="md:!grid-cols-2">
        {filtered.map((project, idx) => (
          <motion.div key={project.id} {...anim(0.15 + idx * 0.07)}>
            <div
              className="neo-card"
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') setSelectedProject(project); }}
              style={{ cursor: 'pointer', overflow: 'hidden', padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }}
            >
              {/* Thumbnail in mockup frame */}
              {project.thumbnail ? (
                <div className="screenshot-frame" style={{ borderRadius: 0, border: 'none', borderBottom: 'var(--border-width) solid var(--border-strong)', boxShadow: 'none' }}>
                  <div style={{ position: 'relative', aspectRatio: '16/10' }}>
                    <Image
                      src={project.thumbnail}
                      alt={t(project.subtitle)}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'top' }}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                    />
                  </div>
                </div>
              ) : (
                <div style={{
                  aspectRatio: '16/10',
                  background: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: '2.5rem', fontWeight: 700, color: 'var(--bg-elevated)' }}>
                    {project.title.charAt(0)}
                  </span>
                </div>
              )}

              <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-elevated)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                  <span className="tag-pill" style={{ background: project.category === 'web' ? 'var(--accent-blue)' : project.category === 'ai-automation' ? 'var(--accent-red)' : 'var(--accent-purple)', color: '#fff', fontSize: '0.6875rem' }}>
                    {project.category === 'web' ? 'Web' : project.category === 'ai-automation' ? 'AI' : 'UI/UX'}
                  </span>
                  {project.stack.slice(0, 3).map((s) => (
                    <span key={s} className="tag-pill" style={{ fontSize: '0.6875rem' }}>{s}</span>
                  ))}
                </div>

                <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: '1.25rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: 8, textTransform: 'uppercase' }}>
                  {project.title}
                </h3>
                <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-tertiary)', flex: 1, marginBottom: 24 }}>
                  {t(project.subtitle)}
                </p>

                <span style={{
                  fontSize: '0.75rem',
                  fontFamily: "'Satoshi', sans-serif",
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  textTransform: 'uppercase',
                  border: '2px solid var(--border-strong)',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-sm)',
                  boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                  alignSelf: 'flex-start',
                }}>
                  {t(translations.projects.view_case_study)}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="9 18 15 12 9 6" /></svg>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
