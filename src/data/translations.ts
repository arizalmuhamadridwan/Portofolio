// ═══════════════════════════════════════════════════════
// TRANSLATIONS — Bilingual content (ID default + EN toggle)
// ═══════════════════════════════════════════════════════

export type Locale = 'id' | 'en';

export const translations = {
  // ── Navigation ──
  nav: {
    about: { id: 'Tentang', en: 'About' },
    projects: { id: 'Proyek', en: 'Projects' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    certifications: { id: 'Sertifikasi', en: 'Certifications' },
    skills: { id: 'Keahlian', en: 'Skills' },
    contact: { id: 'Kontak', en: 'Contact' },
  },

  // ── Hero Section ──
  hero: {
    greeting: { id: 'Halo, saya', en: "Hi, I'm" },
    name: { id: 'Arizal Muhamad Ridwan', en: 'Arizal Muhamad Ridwan' },
    role: {
      id: 'Fullstack Developer &\nAI Automation Engineer',
      en: 'Fullstack Developer &\nAI Automation Engineer',
    },
    description: {
      id: 'Membangun aplikasi web fullstack, merancang sistem AI automation yang berjalan di production, dan mendesain antarmuka pengguna yang bermakna.',
      en: 'Building fullstack web applications, designing AI automation systems that run in production, and crafting meaningful user interfaces.',
    },
    cta_projects: { id: 'Lihat Proyek', en: 'View Projects' },
    cta_cv: { id: 'Download CV', en: 'Download CV' },
  },

  // ── About Section ──
  about: {
    label: { id: 'Tentang Saya', en: 'About Me' },
    title: {
      id: 'Engineer yang membangun\ndengan presisi & tujuan',
      en: 'An engineer who builds\nwith precision & purpose',
    },
    bio: {
      id: 'Mahasiswa Sistem Informasi di STT Terpadu Nurul Fikri dengan IPK 3.99/4.00. Saya menggabungkan keahlian fullstack development, AI automation, dan UI/UX design untuk membangun solusi digital yang berdampak - dari arsitektur backend hingga pengalaman pengguna yang intuitif.',
      en: "Information Systems student at STT Terpadu Nurul Fikri with a 3.99/4.00 GPA. I combine fullstack development, AI automation, and UI/UX design skills to build impactful digital solutions - from backend architecture to intuitive user experiences.",
    },
    pillar_fullstack: {
      title: { id: 'Fullstack Development', en: 'Fullstack Development' },
      desc: {
        id: 'React & Laravel - dari antarmuka responsif hingga API robust, dibangun untuk skala.',
        en: 'React & Laravel - from responsive interfaces to robust APIs, built to scale.',
      },
    },
    pillar_ai: {
      title: { id: 'AI Automation', en: 'AI Automation' },
      desc: {
        id: 'n8n, RAG, & LLM — merancang workflow otomasi yang benar-benar berjalan, bukan sekadar demo.',
        en: 'n8n, RAG, & LLMs — designing automation workflows that actually run, not just demos.',
      },
    },
    pillar_design: {
      title: { id: 'UI/UX Design', en: 'UI/UX Design' },
      desc: {
        id: 'Figma - mendesain antarmuka dengan empati pengguna dan ketelitian detail.',
        en: 'Figma - designing interfaces with user empathy and meticulous detail.',
      },
    },
  },

  // ── Projects Section ──
  projects: {
    label: { id: 'Proyek Unggulan', en: 'Featured Projects' },
    title: {
      id: 'Karya yang membuktikan\nkemampuan',
      en: 'Work that proves\ncapability',
    },
    other_label: { id: 'Proyek Lainnya', en: 'Other Projects' },
    other_title: {
      id: 'Lebih banyak yang\nsudah dibangun',
      en: 'More things\nI\'ve built',
    },
    filter_all: { id: 'Semua', en: 'All' },
    filter_web: { id: 'Web', en: 'Web' },
    filter_ai: { id: 'AI Automation', en: 'AI Automation' },
    filter_design: { id: 'UI/UX Design', en: 'UI/UX Design' },
    view_case_study: { id: 'Lihat Studi Kasus', en: 'View Case Study' },
    view_live: { id: 'Lihat Live', en: 'View Live' },
    problem: { id: 'Masalah', en: 'Problem' },
    solution: { id: 'Solusi', en: 'Solution' },
    technology: { id: 'Teknologi', en: 'Technology' },
    implementation: { id: 'Implementasi', en: 'Implementation' },
    result: { id: 'Hasil', en: 'Result' },
    close: { id: 'Tutup', en: 'Close' },
  },

  // ── Experience Section ──
  experience: {
    label: { id: 'Pengalaman', en: 'Experience' },
    title: {
      id: 'Perjalanan profesional\nsejauh ini',
      en: 'Professional journey\nso far',
    },
  },

  // ── Certifications Section ──
  certifications: {
    label: { id: 'Sertifikasi', en: 'Certifications' },
    title: {
      id: 'Divalidasi oleh\ninstitusi terpercaya',
      en: 'Validated by\ntrusted institutions',
    },
    view_cert: { id: 'Lihat Sertifikat', en: 'View Certificate' },
  },

  // ── Skills Section ──
  skills: {
    label: { id: 'Keahlian', en: 'Skills' },
    title: {
      id: 'Perangkat & teknologi\nyang saya kuasai',
      en: 'Tools & technologies\nI work with',
    },
  },

  // ── Contact Section ──
  contact: {
    label: { id: 'Kontak', en: 'Contact' },
    title: {
      id: 'Mari bekerja sama',
      en: "Let's work together",
    },
    description: {
      id: 'Tertarik berkolaborasi atau punya proyek yang ingin didiskusikan? Hubungi saya melalui form di bawah atau langsung via email.',
      en: "Interested in collaborating or have a project to discuss? Reach out through the form below or directly via email.",
    },
    name_label: { id: 'Nama', en: 'Name' },
    email_label: { id: 'Email', en: 'Email' },
    message_label: { id: 'Pesan', en: 'Message' },
    send: { id: 'Kirim Pesan', en: 'Send Message' },
    download_cv: { id: 'Download CV', en: 'Download CV' },
  },

  // ── Footer ──
  footer: {
    built_with: {
      id: 'Dibangun dengan Next.js, Three.js & Framer Motion',
      en: 'Built with Next.js, Three.js & Framer Motion',
    },
    rights: {
      id: '© 2026 Arizal Muhamad Ridwan. Hak cipta dilindungi.',
      en: '© 2026 Arizal Muhamad Ridwan. All rights reserved.',
    },
  },
} as const;

export function t(
  key: Record<Locale, string>,
  locale: Locale
): string {
  return key[locale] || key['id'];
}
