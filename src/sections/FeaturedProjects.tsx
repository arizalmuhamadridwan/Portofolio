'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { featuredProjects, ProjectData } from '@/data/projects';
import ProjectModal from '@/components/ProjectModal';

export default function FeaturedProjects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const gizimon = featuredProjects.find((p) => p.id === 'gizimon')!;
  const n8n = featuredProjects.find((p) => p.id === 'n8n-workflows')!;
  const mathverse = featuredProjects.find((p) => p.id === 'mathverse')!;

  const anim = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 28 } as const,
          animate: isInView ? ({ opacity: 1, y: 0 } as const) : {},
          transition: { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="projects" className="section" ref={ref}>
      {/* Section header — with explicit spacing below */}
      <motion.div {...anim(0)} style={{ marginBottom: 56 }}>
        <p className="section-label">{t(translations.projects.label)}</p>
        <h2 className="section-title" style={{ whiteSpace: 'pre-line', marginBottom: 0 }}>
          {t(translations.projects.title)}
        </h2>
      </motion.div>

      {/* ═══ GIZIMON — Full-width hero card ═══ */}
      <motion.div {...anim(0.15)} style={{ marginBottom: 28 }}>
        <div
          className="neo-card"
          onClick={() => setSelectedProject(gizimon)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter') setSelectedProject(gizimon); }}
          style={{ cursor: 'pointer', overflow: 'hidden', padding: 0, display: 'block', border: 'var(--border-width) solid var(--border-strong)' }}
        >
          {/* Screenshot in mockup frame */}
          <div style={{ position: 'relative' }}>
            <div className="screenshot-frame" style={{ borderRadius: 0, border: 'none', boxShadow: 'none' }}>
              <div style={{ position: 'relative', height: 'clamp(240px, 35vw, 420px)' }}>
                <Image
                  src={gizimon.thumbnail}
                  alt={t(gizimon.subtitle)}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top' }}
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  priority
                />
              </div>
            </div>
            {/* Gradient overlay for text legibility */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '60%',
                background: 'linear-gradient(to top, var(--bg-secondary) 5%, rgba(0,0,0,0.4) 50%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Content below image — NOT overlapping */}
          <div style={{ padding: '32px 32px 40px', background: 'var(--bg-elevated)', borderTop: 'var(--border-width) solid var(--border-strong)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
              <span className="tag-pill" style={{ background: 'var(--accent-blue)', color: '#fff' }}>Web</span>
              {gizimon.stack.map((s) => <span key={s} className="tag-pill">{s}</span>)}
            </div>
            <h3
              style={{
                fontFamily: "'Cabinet Grotesk', sans-serif",
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 900,
                color: 'var(--text-primary)',
                marginBottom: 8,
                textTransform: 'uppercase',
              }}
            >
              {gizimon.title}
            </h3>
            <p style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--text-secondary)', marginBottom: 8 }}>
              {t(gizimon.subtitle)}
            </p>
            <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 24 }}>
              {t(gizimon.role)}
            </p>

            {/* Buttons — proper spacing, no overlap */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <span className="btn-primary" style={{ fontSize: '0.8125rem', padding: '10px 22px' }}>
                {t(translations.projects.view_case_study)}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
              </span>
              {gizimon.liveUrl && (
                <a
                  href={gizimon.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ fontSize: '0.8125rem', padding: '10px 22px' }}
                  onClick={(e) => e.stopPropagation()}
                >
                  Live Demo
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ═══ n8n (40%) + MathVerse (60%) — Asymmetric split ═══ */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }} className="lg:!grid-cols-[2fr_3fr]">
        {/* n8n Workflows */}
        <motion.div {...anim(0.3)}>
          <div
            className="neo-card"
            onClick={() => setSelectedProject(n8n)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') setSelectedProject(n8n); }}
            style={{ cursor: 'pointer', padding: 32, height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <span className="tag-pill" style={{ background: 'var(--accent-red)', color: '#fff' }}>AI Automation</span>
              <span className="tag-pill">n8n</span>
            </div>

            <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: 8, textTransform: 'uppercase' }}>
              {n8n.title}
            </h3>
            <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 24 }}>
              {t(n8n.subtitle)}
            </p>

            {/* 2 representative workflow screenshots (not all dumped) */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {n8n.images.slice(0, 2).map((img, idx) => (
                <div key={idx} className="screenshot-frame" style={{ flex: 1 }}>
                  <div style={{ position: 'relative', height: '100%', minHeight: 100 }}>
                    <Image
                      src={img.src}
                      alt={t(img.alt)}
                      fill
                      style={{ objectFit: 'cover' }}
                      sizes="(max-width: 768px) 100vw, 35vw"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20 }}>
              <span style={{ fontSize: '0.8125rem', fontFamily: "'Satoshi', sans-serif", fontWeight: 600, color: 'var(--ember)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {t(translations.projects.view_case_study)}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
              </span>
            </div>
          </div>
        </motion.div>

        {/* MathVerse */}
        <motion.div {...anim(0.4)}>
          <div
            className="neo-card"
            onClick={() => setSelectedProject(mathverse)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') setSelectedProject(mathverse); }}
            style={{ cursor: 'pointer', overflow: 'hidden', padding: 0, height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            <div style={{ padding: '32px 32px 0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <span className="tag-pill" style={{ background: 'var(--accent-purple)', color: '#fff' }}>UI/UX Design</span>
                <span className="tag-pill">Figma</span>
              </div>
              <h3 style={{ fontFamily: "'Cabinet Grotesk', sans-serif", fontSize: '1.75rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: 8, textTransform: 'uppercase' }}>
                {mathverse.title}
              </h3>
              <p style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 24 }}>
                {t(mathverse.subtitle)}
              </p>
            </div>

            {/* Figma screenshot */}
            <div style={{ flex: 1, position: 'relative', minHeight: 260 }}>
              <Image
                src={mathverse.thumbnail}
                alt={t(mathverse.subtitle)}
                fill
                style={{ objectFit: 'cover', objectPosition: 'top' }}
                sizes="(max-width: 768px) 100vw, 60vw"
                loading="lazy"
              />
            </div>

            <div style={{ padding: '16px 28px 24px' }}>
              <span style={{ fontSize: '0.8125rem', fontFamily: "'Satoshi', sans-serif", fontWeight: 600, color: 'var(--ember)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {t(translations.projects.view_case_study)}
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
