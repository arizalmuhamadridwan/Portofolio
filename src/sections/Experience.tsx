'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { experiences } from '@/data/experience';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const { locale, t } = useLocale();
  const prefersReduced = useReducedMotion();

  const anim = (delay: number) =>
    prefersReduced ? {} : {
      initial: { opacity: 0, y: 20 } as const,
      animate: isInView ? ({ opacity: 1, y: 0 } as const) : {},
      transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
    };

  return (
    <section id="experience" className="section" ref={ref}>
      <motion.div {...anim(0)} style={{ marginBottom: 64 }}>
        <p className="section-label">{t(translations.experience.label)}</p>
        <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
          {t(translations.experience.title)}
        </h2>
      </motion.div>

      {/* Timeline — true alternating left/right on desktop */}
      <div style={{ position: 'relative', maxWidth: 900, margin: '0 auto' }}>
        {/* Vertical connector line */}
        <div
          style={{
            position: 'absolute',
            left: 20,
            top: 0,
            bottom: 0,
            width: 1,
            background: 'var(--bg-elevated)',
          }}
          className="md:!left-1/2"
        />

        {experiences.map((exp, idx) => {
          const isEven = idx % 2 === 0;
          const responsibilities = locale === 'id' ? exp.responsibilities.id : exp.responsibilities.en;

          return (
            <motion.div
              key={exp.id}
              {...anim(0.15 + idx * 0.12)}
              style={{
                position: 'relative',
                marginBottom: idx < experiences.length - 1 ? 56 : 0,
                paddingLeft: 52,
              }}
              className="md:!pl-0"
            >
              {/* Node dot */}
              <div
                style={{
                  position: 'absolute',
                  left: 14,
                  top: 28,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: 'var(--accent-red)',
                  border: '2px solid var(--border-strong)',
                  boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                  zIndex: 2,
                }}
                className="md:!left-[calc(50%-6px)]"
              />

              <div
                className="flex flex-col md:grid md:gap-12"
                style={{
                  gridTemplateColumns: '1fr 1fr',
                }}
              >
                {/* Single Date Element */}
                <div
                  className="flex items-start"
                  style={{
                    order: isEven ? 1 : 2,
                    justifyContent: isEven ? 'flex-end' : 'flex-start',
                    textAlign: isEven ? 'right' : 'left',
                  }}
                >
                  <span
                    className={`block md:inline-block md:pt-6 ${isEven ? 'md:pr-10' : 'md:pl-10'}`}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.875rem',
                      fontWeight: 800,
                      color: '#111',
                      background: 'var(--accent-yellow)',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '2px solid var(--border-strong)',
                      boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                      marginBottom: '12px',
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                {/* Card Element */}
                <div
                  style={{
                    order: isEven ? 2 : 1,
                  }}
                  className={isEven ? 'md:pl-10' : 'md:pr-10'}
                >
                  <div className="neo-card" style={{ padding: 32, background: 'var(--bg-elevated)' }}>
                    <h3 style={{
                      fontFamily: "'Cabinet Grotesk', sans-serif",
                      fontSize: '1.25rem',
                      fontWeight: 900,
                      color: 'var(--text-primary)',
                      marginBottom: 4,
                      textTransform: 'uppercase'
                    }}>
                      {t(exp.title)}
                    </h3>
                    <p style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.875rem',
                      fontWeight: 800,
                      color: 'var(--primary-brand)',
                      marginBottom: 16,
                    }}>
                      {exp.organization}
                    </p>
                    <p style={{
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      lineHeight: 1.6,
                      marginBottom: 20,
                    }}>
                      {t(exp.description)}
                    </p>

                    <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0' }}>
                      {responsibilities.map((item, i) => (
                        <li key={i} style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 10,
                          fontSize: '0.8125rem',
                          color: 'var(--text-secondary)',
                          marginBottom: 8,
                          lineHeight: 1.5,
                        }}>
                          <span style={{
                            marginTop: 7,
                            width: 8,
                            height: 8,
                            border: '2px solid var(--border-strong)',
                            background: 'var(--accent-red)',
                            flexShrink: 0,
                          }} />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {exp.tags.map((tag) => (
                        <span key={tag} className="tag-pill" style={{ fontSize: '0.6875rem' }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
