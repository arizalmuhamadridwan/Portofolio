'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { useLocale, translations } from '@/context/LocaleContext';
import { useTheme } from '@/context/ThemeContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const NeuralMesh = dynamic(() => import('@/components/three/NeuralMesh'), {
  ssr: false,
  loading: () => null,
});

const techTags = ['React', 'Laravel', 'n8n', 'Figma', 'TypeScript', 'Tailwind CSS'];

export default function Hero() {
  const { t } = useLocale();
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const isDark = theme === 'dark';

  const fadeUp = prefersReduced
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      {/* 3D mesh — CONTAINED, not full bleed */}
      <NeuralMesh isDark={isDark} />

      {/* Bottom fade to blend into next section */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '30%',
          background: `linear-gradient(to bottom, transparent, var(--bg-primary))`,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Content — sits above 3D, high z-index */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: 960,
          margin: '0 auto',
          padding: '0 24px',
          textAlign: 'center',
        }}
      >
        {/* Greeting */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '1rem',
            color: '#111',
            background: 'var(--accent-yellow)',
            display: 'inline-block',
            padding: '8px 16px',
            border: '2px solid var(--border-strong)',
            boxShadow: '4px 4px 0px 0px var(--shadow-color)',
            marginBottom: 24,
            fontWeight: 800,
            textTransform: 'uppercase',
          }}
        >
          {t(translations.hero.greeting)}
        </motion.p>

        {/* Name */}
        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
          style={{
            fontFamily: "'Cabinet Grotesk', sans-serif",
            fontWeight: 900,
            lineHeight: 0.95,
            marginBottom: 28,
            color: 'var(--text-primary)',
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            textTransform: 'uppercase',
            textShadow: '4px 4px 0px var(--shadow-color)'
          }}
        >
          {t(translations.hero.name)}
        </motion.h1>

        {/* Role */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontWeight: 800,
            color: 'var(--primary-brand)',
            marginBottom: 20,
            whiteSpace: 'pre-line',
            textTransform: 'uppercase'
          }}
        >
          {t(translations.hero.role)}
        </motion.p>

        {/* Description */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(0.9375rem, 1.5vw, 1.0625rem)',
            color: 'var(--text-tertiary)',
            maxWidth: 640,
            margin: '0 auto 40px',
            lineHeight: 1.7,
          }}
        >
          {t(translations.hero.description)}
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap', marginBottom: 36 }}
        >
          <button
            onClick={() => {
              const el = document.getElementById('projects');
              if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
            }}
            className="btn-primary"
          >
            {t(translations.hero.cta_projects)}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" /></svg>
          </button>
          <a href="/cv/ArizalMuhamadRidwan_CV.pdf" download className="btn-secondary">
            {t(translations.hero.cta_cv)}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
          </a>
        </motion.div>

        {/* Tech Tags */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.85, ease: [0.16, 1, 0.3, 1] as const }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}
        >
          {techTags.map((tag) => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={prefersReduced ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.1 }}
        style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}
      >
        <motion.div
          animate={prefersReduced ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 32,
            height: 32,
            background: 'var(--accent-red)',
            border: '2px solid var(--border-strong)',
            boxShadow: '4px 4px 0px 0px var(--shadow-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#111',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
