'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { skillGroups } from '@/data/skills';
import { Code2, Server, Wrench, Palette, Building, Bot } from 'lucide-react';

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();

  const anim = (delay: number) =>
    prefersReduced ? {} : {
      initial: { opacity: 0, y: 20 } as const,
      animate: isInView ? ({ opacity: 1, y: 0 } as const) : {},
      transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
    };

  // Sort by number of skills (most first) for visual weight
  const sorted = [...skillGroups].sort((a, b) => b.skills.length - a.skills.length);

  return (
    <section id="skills" className="section mesh-gradient-bg" ref={ref}>
      <motion.div {...anim(0)} style={{ marginBottom: 48 }}>
        <p className="section-label">{t(translations.skills.label)}</p>
        <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
          {t(translations.skills.title)}
        </h2>
      </motion.div>

      {/* 
        Proportional masonry-like layout:
        Row 1: Frontend (7 skills, wide) + Backend (3 skills, narrow)
        Row 2: Tools (5 skills, wide) + AI Tools (2, narrow)
        Row 3: Business Systems (2) + UI/UX (1)
        Uses CSS grid with named areas for intentional asymmetry
      */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: 24,
        }}
        className="md:!grid-cols-[3fr_2fr]"
      >
        {sorted.map((group, gIdx) => {
          // Larger groups get full-width feel
          const isLarge = group.skills.length >= 5;

          const IconComponent = {
            'Frontend': Code2,
            'Backend': Server,
            'Tools': Wrench,
            'UI/UX': Palette,
            'Business Systems': Building,
            'AI Tools': Bot
          }[group.category] || Code2;

          return (
            <motion.div
              key={group.category}
              {...anim(0.12 + gIdx * 0.06)}
              className={isLarge && gIdx < 2 ? '' : ''}
            >
              <div className="neo-card" style={{ padding: 32, height: '100%', background: 'var(--bg-elevated)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    background: 'var(--primary-brand)',
                    color: '#111',
                    padding: '8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '2px solid var(--border-strong)',
                    boxShadow: '2px 2px 0px 0px var(--shadow-color)'
                  }}>
                    <IconComponent size={24} strokeWidth={2.5} />
                  </div>
                  <h3 style={{
                    fontFamily: "'Satoshi', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--text-primary)',
                  }}>
                    {group.category}
                  </h3>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.875rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    background: 'var(--accent-cyan)',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '2px solid var(--border-strong)',
                    marginLeft: 'auto',
                  }}>
                    {group.skills.length}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {group.skills.map((skill, sIdx) => (
                    <motion.span
                      key={skill}
                      initial={prefersReduced ? {} : { opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.25,
                        delay: 0.25 + gIdx * 0.06 + sIdx * 0.03,
                        ease: [0.16, 1, 0.3, 1] as const,
                      }}
                      className="tag-pill"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
