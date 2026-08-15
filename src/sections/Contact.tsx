'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const socialLinks = [
  {
    name: 'Email',
    href: 'mailto:risalmestiono045@gmail.com',
    value: 'risalmestiono045@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/arizal-muhamad-ridwan-231327294/',
    value: 'Arizal Muhamad Ridwan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/arizalmuhamadridwan',
    value: 'arizalmuhamadridwan',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const { locale, t } = useLocale();
  const prefersReduced = useReducedMotion();

  const anim = (delay: number) =>
    prefersReduced ? {} : {
      initial: { opacity: 0, y: 24 } as const,
      animate: isInView ? ({ opacity: 1, y: 0 } as const) : {},
      transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
    };

  return (
    <section id="contact" className="section" ref={ref}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <motion.div {...anim(0)} style={{ textAlign: 'center', marginBottom: 48 }}>
          <p className="section-label">{t(translations.contact.label)}</p>
          <h2 className="section-title" style={{ marginBottom: 16 }}>
            {t(translations.contact.title)}
          </h2>
          <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--text-tertiary)', maxWidth: 520, margin: '0 auto' }}>
            {t(translations.contact.description)}
          </p>
        </motion.div>

        {/* Social links */}
        <motion.div {...anim(0.1)} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.name !== 'Email' ? '_blank' : undefined}
              rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
              className="neo-card"
              style={{ padding: 24, display: 'flex', alignItems: 'center', gap: 16, textDecoration: 'none', background: 'var(--bg-elevated)', transition: 'all 0.2s ease', cursor: 'pointer' }}
            >
              <div style={{
                width: 48,
                height: 48,
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--primary-brand)',
                color: '#111',
                border: '2px solid var(--border-strong)',
                boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                flexShrink: 0,
                transition: 'transform 0.3s ease',
              }}>
                {link.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  color: 'var(--text-secondary)',
                  marginBottom: 4,
                }}>
                  {link.name}
                </p>
                <p style={{
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontSize: '1.25rem',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {link.value}
                </p>
              </div>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
            </a>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.form
          {...anim(0.2)}
          className="neo-card"
          style={{ padding: 32, marginBottom: 32, background: 'var(--bg-elevated)' }}
          action="mailto:risalmestiono045@gmail.com"
          method="POST"
          encType="text/plain"
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16, marginBottom: 16 }} className="md:!grid-cols-2">
            <div>
              <label htmlFor="contact-name" style={{
                display: 'block', fontSize: '0.875rem', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800,
                textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: 8,
              }}>
                {t(translations.contact.name_label)}
              </label>
              <input
                id="contact-name" name="name" type="text" required
                placeholder={locale === 'id' ? 'Nama Anda' : 'Your Name'}
                style={{
                  width: '100%', padding: '14px 16px', borderRadius: 'var(--radius-sm)', fontSize: '1rem',
                  background: 'var(--bg-primary)', border: '2px solid var(--border-strong)',
                  color: 'var(--text-primary)', fontFamily: "'Inter', sans-serif", fontWeight: 600,
                  outline: 'none', transition: 'box-shadow 0.2s ease',
                  boxShadow: '4px 4px 0px 0px var(--shadow-color)'
                }}
                onFocus={(e) => (e.target as HTMLElement).style.boxShadow = '2px 2px 0px 0px var(--shadow-color)'}
                onBlur={(e) => (e.target as HTMLElement).style.boxShadow = '4px 4px 0px 0px var(--shadow-color)'}
              />
            </div>
            <div>
              <label htmlFor="contact-email" style={{
                display: 'block', fontSize: '0.875rem', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800,
                textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: 8,
              }}>
                {t(translations.contact.email_label)}
              </label>
              <input
                id="contact-email" name="email" type="email" required
                placeholder={locale === 'id' ? 'email@anda.com' : 'your@email.com'}
                style={{
                  width: '100%', padding: '14px 16px', borderRadius: 'var(--radius-sm)', fontSize: '1rem',
                  background: 'var(--bg-primary)', border: '2px solid var(--border-strong)',
                  color: 'var(--text-primary)', fontFamily: "'Inter', sans-serif", fontWeight: 600,
                  outline: 'none', transition: 'box-shadow 0.2s ease',
                  boxShadow: '4px 4px 0px 0px var(--shadow-color)'
                }}
                onFocus={(e) => (e.target as HTMLElement).style.boxShadow = '2px 2px 0px 0px var(--shadow-color)'}
                onBlur={(e) => (e.target as HTMLElement).style.boxShadow = '4px 4px 0px 0px var(--shadow-color)'}
              />
            </div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <label htmlFor="contact-message" style={{
              display: 'block', fontSize: '0.875rem', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800,
              textTransform: 'uppercase', color: 'var(--text-primary)', marginBottom: 8,
            }}>
              {t(translations.contact.message_label)}
            </label>
            <textarea
              id="contact-message" name="message" rows={5} required
              placeholder={locale === 'id' ? 'Ceritakan proyek atau ide Anda...' : 'Tell me about your project or idea...'}
              style={{
                width: '100%', padding: '14px 16px', borderRadius: 'var(--radius-sm)', fontSize: '1rem',
                background: 'var(--bg-primary)', border: '2px solid var(--border-strong)',
                color: 'var(--text-primary)', fontFamily: "'Inter', sans-serif", fontWeight: 600,
                outline: 'none', resize: 'none', transition: 'box-shadow 0.2s ease',
                boxShadow: '4px 4px 0px 0px var(--shadow-color)'
              }}
              onFocus={(e) => (e.target as HTMLElement).style.boxShadow = '2px 2px 0px 0px var(--shadow-color)'}
              onBlur={(e) => (e.target as HTMLElement).style.boxShadow = '4px 4px 0px 0px var(--shadow-color)'}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            {t(translations.contact.send)}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
          </button>
        </motion.form>

        {/* Download CV */}
        <motion.div {...anim(0.3)} style={{ textAlign: 'center' }}>
          <a href="/cv/ArizalMuhamadRidwan_CV.pdf" download className="btn-secondary" style={{ display: 'inline-flex' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
            {t(translations.contact.download_cv)}
          </a>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        {...anim(0.4)}
        style={{
          marginTop: 120,
          paddingTop: 32,
          borderTop: 'var(--border-width) solid var(--border-strong)',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 4 }}>
          {t(translations.footer.built_with)}
        </p>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {t(translations.footer.rights)}
        </p>
      </motion.footer>
    </section>
  );
}
