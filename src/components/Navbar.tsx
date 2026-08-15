'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';
import { useLocale, translations } from '@/context/LocaleContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const navLinks = [
  { key: 'about', href: '#about' },
  { key: 'projects', href: '#projects' },
  { key: 'experience', href: '#experience' },
  { key: 'certifications', href: '#certifications' },
  { key: 'skills', href: '#skills' },
  { key: 'contact', href: '#contact' },
] as const;

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { locale, toggleLocale, t } = useLocale();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navLinks.forEach(({ key }) => {
      const el = document.getElementById(key);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(key); },
        { rootMargin: '-30% 0px -60% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={prefersReduced ? {} : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: scrolled ? 'var(--bg-elevated)' : 'transparent',
          borderBottom: scrolled ? 'var(--border-width) solid var(--border-strong)' : 'none',
          boxShadow: scrolled ? 'var(--shadow-neo)' : 'none',
          transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
        }}
      >
        <div
          className="px-4 md:px-6"
          style={{
            maxWidth: 1280,
            margin: '0 auto',
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
            }}
            style={{
              fontFamily: "'Cabinet Grotesk', sans-serif",
              fontSize: '1.25rem',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              textTransform: 'uppercase',
              textShadow: '2px 2px 0px var(--shadow-color)',
            }}
          >
            <span style={{ color: 'var(--primary-brand)' }}>A</span>rizal
            <span style={{ color: 'var(--text-primary)', display: 'inline' }}> .dev</span>
          </a>

          {/* Desktop Nav Links — explicit gap between items */}
          <div
            style={{
              display: 'none',
              alignItems: 'center',
              gap: 8,
            }}
            className="lg:!flex"
          >
            {navLinks.map(({ key, href }) => (
              <button
                key={key}
                onClick={() => handleNavClick(href)}
                style={{
                  position: 'relative',
                  padding: '8px 16px',
                  fontSize: '0.875rem',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  color: activeSection === key ? '#111' : 'var(--text-primary)',
                  background: activeSection === key ? 'var(--primary-brand)' : 'transparent',
                  border: activeSection === key ? '2px solid var(--border-strong)' : '2px solid transparent',
                  boxShadow: activeSection === key ? '2px 2px 0px 0px var(--shadow-color)' : 'none',
                  cursor: 'pointer',
                  borderRadius: 'var(--radius-sm)',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                  textTransform: 'uppercase'
                }}
                onMouseEnter={(e) => {
                  if (activeSection !== key) {
                    (e.target as HTMLElement).style.background = 'var(--bg-tertiary)';
                    (e.target as HTMLElement).style.border = '2px solid var(--border-strong)';
                    (e.target as HTMLElement).style.boxShadow = '2px 2px 0px 0px var(--shadow-color)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== key) {
                    (e.target as HTMLElement).style.background = 'transparent';
                    (e.target as HTMLElement).style.border = '2px solid transparent';
                    (e.target as HTMLElement).style.boxShadow = 'none';
                  }
                }}
              >
                {t(translations.nav[key as keyof typeof translations.nav])}
                {activeSection === key && !prefersReduced && (
                  <motion.div
                    layoutId="nav-indicator"
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 16,
                      right: 16,
                      height: 2,
                      borderRadius: 1,
                      background: 'var(--ember)',
                    }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Language Toggle */}
            <button
              onClick={toggleLocale}
              style={{
                padding: '4px 10px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.875rem',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 800,
                color: 'var(--text-primary)',
                border: '2px solid var(--border-strong)',
                background: 'var(--accent-yellow)',
                boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              title={locale === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              {locale === 'id' ? 'EN' : 'ID'}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary)',
                border: '2px solid var(--border-strong)',
                background: 'var(--accent-cyan)',
                boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex lg:hidden items-center justify-center transition-colors"
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)',
                border: '2px solid var(--border-strong)',
                background: 'var(--accent-red)',
                boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                cursor: 'pointer',
              }}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                {mobileOpen ? (
                  <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                ) : (
                  <><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></>
                )}
              </svg>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 40,
                background: 'rgba(0,0,0,0.8)',
              }}
              className="lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="flex flex-col lg:hidden"
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                zIndex: 60,
                width: 280,
                background: 'var(--bg-elevated)',
                borderLeft: 'var(--border-width) solid var(--border-strong)',
                boxShadow: '-6px 0px 0px 0px var(--shadow-color)',
              }}
            >
              <div style={{ padding: '24px 24px 12px', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center transition-colors"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-sm)',
                    color: 'var(--text-primary)',
                    border: '2px solid var(--border-strong)',
                    background: 'var(--accent-red)',
                    boxShadow: '2px 2px 0px 0px var(--shadow-color)',
                    cursor: 'pointer',
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div style={{ padding: '0 24px 24px' }}>
                {navLinks.map(({ key, href }) => (
                  <button
                    key={key}
                    onClick={() => handleNavClick(href)}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '14px 16px',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '1rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 800,
                      color: activeSection === key ? '#111' : 'var(--text-primary)',
                      background: activeSection === key ? 'var(--primary-brand)' : 'transparent',
                      border: activeSection === key ? '2px solid var(--border-strong)' : '2px solid transparent',
                      boxShadow: activeSection === key ? '2px 2px 0px 0px var(--shadow-color)' : 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      marginBottom: 8,
                      textTransform: 'uppercase'
                    }}
                  >
                    {t(translations.nav[key as keyof typeof translations.nav])}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
