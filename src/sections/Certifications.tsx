'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { certifications } from '@/data/certifications';
import { Building2, Globe, Zap, GraduationCap, Award, Code2 } from 'lucide-react';

const issuerStyles: Record<string, { accent: string; icon: React.ReactNode }> = {
  'BNSP via LSP Teknologi Digital': { accent: '#E8913A', icon: <Building2 size={24} strokeWidth={1.5} /> },
  'ASEAN Foundation & Google.org': { accent: '#34A853', icon: <Globe size={24} strokeWidth={1.5} /> },
  'n8n Academy': { accent: '#FF6D5A', icon: <Zap size={24} strokeWidth={1.5} /> },
  'Nurul Fikri Academy': { accent: '#6B8AFF', icon: <GraduationCap size={24} strokeWidth={1.5} /> },
  'freeCodeCamp': { accent: '#0A0A23', icon: <Code2 size={24} strokeWidth={1.5} /> },
};

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { t } = useLocale();
  const prefersReduced = useReducedMotion();

  const anim = (delay: number) =>
    prefersReduced ? {} : {
      initial: { opacity: 0, y: 24 } as const,
      animate: isInView ? ({ opacity: 1, y: 0 } as const) : {},
      transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
    };

  // BNSP is most important — gets the featured spot
  const bnsp = certifications.find((c) => c.id === 'bnsp-web-dev');
  const rest = certifications.filter((c) => c.id !== 'bnsp-web-dev');

  return (
    <section id="certifications" className="section" ref={ref}>
      <motion.div {...anim(0)} style={{ marginBottom: 48 }}>
        <p className="section-label">{t(translations.certifications.label)}</p>
        <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>
          {t(translations.certifications.title)}
        </h2>
      </motion.div>

      {/* BNSP — Featured large card */}
      {bnsp && (
        <motion.div {...anim(0.12)} style={{ marginBottom: 32 }}>
          <div
            className="neo-card"
            style={{
              padding: 32,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 20,
              flexWrap: 'wrap',
              background: 'var(--accent-yellow)',
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 'var(--radius-sm)',
                background: '#111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-yellow)',
                flexShrink: 0,
                border: '2px solid var(--border-strong)',
                boxShadow: '4px 4px 0px 0px var(--shadow-color)'
              }}
            >
              <Building2 size={36} strokeWidth={2} />
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                <h3 style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontSize: '1.5rem',
                  fontWeight: 900,
                  color: '#111',
                  textTransform: 'uppercase',
                }}>
                  {t(bnsp.name)}
                </h3>
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.875rem',
                  fontWeight: 800,
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: '#111',
                  color: 'var(--accent-yellow)',
                  border: '2px solid var(--border-strong)',
                  boxShadow: '2px 2px 0px 0px var(--shadow-color)'
                }}>
                  {bnsp.year}
                </span>
              </div>
              <p style={{ fontSize: '1rem', fontWeight: 800, color: '#333', marginBottom: 16 }}>
                {bnsp.issuer}
              </p>
              {bnsp.file && (
                <a
                  href={bnsp.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.875rem',
                    fontFamily: "'Satoshi', sans-serif",
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    background: 'var(--bg-elevated)',
                    padding: '8px 16px',
                    borderRadius: 'var(--radius-sm)',
                    border: '2px solid var(--border-strong)',
                    boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    transition: 'all 0.2s ease',
                    textTransform: 'uppercase'
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.transform = 'translate(2px, 2px)';
                    (e.target as HTMLElement).style.boxShadow = '0px 0px 0px 0px var(--shadow-color)';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.transform = 'none';
                    (e.target as HTMLElement).style.boxShadow = '2px 2px 0px 0px var(--shadow-color)';
                  }}
                >
                  {t(translations.certifications.view_cert)}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Other certs — 2-column asymmetric (not 3-column grid) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 24 }} className="md:!grid-cols-2">
        {rest.map((cert, idx) => {
          const bgColors = ['var(--accent-cyan)', 'var(--accent-lime)', 'var(--accent-purple)', 'var(--accent-red)'];
          const bgColor = bgColors[idx % bgColors.length];
          const style = issuerStyles[cert.issuer] || { icon: <Award size={28} strokeWidth={2} /> };
          
          return (
            <motion.div key={cert.id} {...anim(0.2 + idx * 0.06)}>
              <div className="neo-card" style={{ padding: 32, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: bgColor,
                      color: '#111',
                      border: '2px solid var(--border-strong)',
                      boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                    }}
                  >
                    {style.icon}
                  </div>
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '4px 12px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--primary-brand)',
                    color: '#111',
                    border: '2px solid var(--border-strong)',
                    boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                  }}>
                    {cert.year}
                  </span>
                </div>

                <h3 style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  marginBottom: 8,
                  lineHeight: 1.2,
                  textTransform: 'uppercase',
                }}>
                  {t(cert.name)}
                </h3>

                <p style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 24, flex: 1 }}>
                  {cert.issuer}
                </p>

                {cert.file && (
                  <a
                    href={cert.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.75rem',
                      fontFamily: "'Satoshi', sans-serif",
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      background: 'var(--bg-elevated)',
                      border: '2px solid var(--border-strong)',
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-sm)',
                      boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                      transition: 'all 0.2s ease',
                      textTransform: 'uppercase',
                      alignSelf: 'flex-start'
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.transform = 'translate(2px, 2px)';
                      (e.target as HTMLElement).style.boxShadow = '0px 0px 0px 0px var(--shadow-color)';
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.transform = 'none';
                      (e.target as HTMLElement).style.boxShadow = '2px 2px 0px 0px var(--shadow-color)';
                    }}
                  >
                    {t(translations.certifications.view_cert)}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                  </a>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
