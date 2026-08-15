import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LocaleProvider } from '@/context/LocaleContext';

export const metadata: Metadata = {
  title: 'Arizal Muhamad Ridwan - Fullstack Developer & AI Automation Engineer',
  description:
    'Portfolio Arizal Muhamad Ridwan: Fullstack Web Developer (React, Laravel), AI & Workflow Automation Engineer (n8n, RAG), dan UI/UX Designer (Figma). Mahasiswa Sistem Informasi, IPK 3.99/4.00.',
  keywords: [
    'Arizal Muhamad Ridwan',
    'Fullstack Developer',
    'AI Automation Engineer',
    'React',
    'Laravel',
    'n8n',
    'Figma',
    'UI/UX Designer',
    'Portfolio',
  ],
  authors: [{ name: 'Arizal Muhamad Ridwan' }],
  openGraph: {
    title: 'Arizal Muhamad Ridwan - Fullstack Developer & AI Automation Engineer',
    description:
      'Fullstack Web Developer, AI & Workflow Automation Engineer, dan UI/UX Designer. Building impactful digital solutions.',
    type: 'website',
    locale: 'id_ID',
    alternateLocale: 'en_US',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* ── Fontshare Fonts ── */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700,800&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        {/* ── Google Fonts for Inter & JetBrains Mono ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />

        {/* Prevent flash of wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-body">
        <ThemeProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
