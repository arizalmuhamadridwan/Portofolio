'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { GraduationCap } from 'lucide-react';

const pillars = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /><line x1="12" y1="2" x2="12" y2="22" />
      </svg>
    ),
    titleKey: 'pillar_fullstack' as const,
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4c0 1.5-1 3-2 4l-2 2-2-2c-1-1-2-2.5-2-4a4 4 0 0 1 4-4z" />
        <path d="M9 14l-4 4 2 2" /><path d="M15 14l4 4-2 2" />
        <circle cx="12" cy="18" r="2" />
      </svg>
    ),
    titleKey: 'pillar_ai' as const,
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="21" x2="9" y2="9" />
      </svg>
    ),
    titleKey: 'pillar_design' as const,
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();

  const anim = (delay: number) =>
    prefersReduced ? {} : {
      initial: { opacity: 0, y: 24 } as const,
      animate: isInView ? ({ opacity: 1, y: 0 } as const) : {},
      transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
    };

  return (
    <section id="about" className="section" ref={ref}>
      <motion.div {...anim(0)}>
        <p className="section-label">{t(translations.about.label)}</p>
        <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
          {t(translations.about.title)}
        </h2>
      </motion.div>

      {/* Bio + Education */}
      <motion.div {...anim(0.12)} style={{ maxWidth: 720, marginBottom: 64 }}>
        <p style={{
          fontSize: '1.0625rem',
          lineHeight: 1.75,
          color: 'var(--text-secondary)',
          marginBottom: 28,
        }}>
          {t(translations.about.bio)}
        </p>

        {/* Education badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          padding: '16px 24px',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--bg-elevated)',
          border: '2px solid var(--border-strong)',
          boxShadow: '4px 4px 0px 0px var(--shadow-color)'
        }}>
          <span style={{ 
            color: '#111', 
            background: 'var(--accent-cyan)',
            padding: '8px',
            borderRadius: 'var(--radius-sm)',
            border: '2px solid var(--border-strong)',
            display: 'flex' 
          }}><GraduationCap size={24} strokeWidth={2.5} /></span>
          <div>
            <p style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: '1rem',
              fontWeight: 900,
              color: 'var(--text-primary)',
              textTransform: 'uppercase'
            }}>
              STT Terpadu Nurul Fikri - Sistem Informasi
            </p>
            <p style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.875rem',
              fontWeight: 800,
              color: 'var(--primary-brand)',
              marginTop: '4px'
            }}>
              IPK 3.99 / 4.00
            </p>
          </div>
        </div>
      </motion.div>

      {/* Three Pillars */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }} className="md:!grid-cols-3">
        {pillars.map((pillar, idx) => {
          const bgColors = ['var(--accent-yellow)', 'var(--accent-purple)', 'var(--accent-blue)'];
          const data = translations.about[pillar.titleKey];
          return (
            <motion.div key={pillar.titleKey} {...anim(0.25 + idx * 0.1)}>
              <div className="neo-card" style={{ padding: 32, height: '100%', background: 'var(--bg-elevated)' }}>
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: 'var(--radius-sm)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 24,
                  background: bgColors[idx],
                  color: '#111',
                  border: '2px solid var(--border-strong)',
                  boxShadow: '2px 2px 0px 0px var(--shadow-color)'
                }}>
                  {pillar.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  marginBottom: 12,
                  textTransform: 'uppercase'
                }}>
                  {t(data.title)}
                </h3>
                <p style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  lineHeight: 1.6,
                  color: 'var(--text-secondary)',
                }}>
                  {t(data.desc)}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Avatar */}
      <motion.div
        {...anim(0.6)}
        style={{ marginTop: 64, display: 'flex', justifyContent: 'center' }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontSize: '1.75rem',
            fontWeight: 900,
            background: 'var(--accent-red)',
            color: '#fff',
            border: '2px solid var(--border-strong)',
            boxShadow: '4px 4px 0px 0px var(--shadow-color)',
            cursor: 'default',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.transform = 'translate(-2px, -2px)';
            (e.target as HTMLElement).style.boxShadow = '6px 6px 0px 0px var(--shadow-color)';
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.transform = 'none';
            (e.target as HTMLElement).style.boxShadow = '4px 4px 0px 0px var(--shadow-color)';
          }}
        >
          AR
        </div>
      </motion.div>
    </section>
  );
}
