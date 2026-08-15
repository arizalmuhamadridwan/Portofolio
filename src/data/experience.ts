// ═══════════════════════════════════════════════════════
// EXPERIENCE DATA — Timeline entries from CV & certificates
// ═══════════════════════════════════════════════════════

import { Locale } from './translations';

export interface ExperienceEntry {
  id: string;
  period: string;
  title: Record<Locale, string>;
  organization: string;
  description: Record<Locale, string>;
  responsibilities: Record<Locale, string[]>;
  tags: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    id: 'freelance',
    period: '2023 – Sekarang',
    title: {
      id: 'Freelance IT Project Assistant',
      en: 'Freelance IT Project Assistant',
    },
    organization: 'Independent',
    description: {
      id: 'Membantu berbagai klien dalam pengerjaan proyek IT, mulai dari pengembangan web hingga integrasi sistem.',
      en: 'Assisting various clients in IT projects, from web development to system integration.',
    },
    responsibilities: {
      id: [
        'Pengembangan dan pemeliharaan website klien',
        'Konsultasi teknis dan troubleshooting',
        'Integrasi sistem dan workflow automation',
      ],
      en: [
        'Client website development and maintenance',
        'Technical consultation and troubleshooting',
        'System integration and workflow automation',
      ],
    },
    tags: ['React', 'Laravel', 'Tailwind CSS', 'n8n'],
  },
  {
    id: 'si-ai',
    period: 'Feb – Jul 2026',
    title: {
      id: 'Studi Independen - AI for Business',
      en: 'Independent Study - AI for Business',
    },
    organization: 'Nurul Fikri Academy',
    description: {
      id: 'Program studi independen berfokus pada penerapan AI untuk kebutuhan bisnis, termasuk workflow automation dan RAG.',
      en: 'Independent study program focused on AI applications for business needs, including workflow automation and RAG.',
    },
    responsibilities: {
      id: [
        'Membangun workflow automation menggunakan n8n',
        'Implementasi RAG (Retrieval-Augmented Generation) untuk chatbot',
        'Integrasi AI dengan tools bisnis (Telegram, Notion, Groq)',
        'Membangun 3 final project workflow automation kompleks',
      ],
      en: [
        'Building workflow automation using n8n',
        'Implementing RAG (Retrieval-Augmented Generation) for chatbots',
        'AI integration with business tools (Telegram, Notion, Groq)',
        'Building 3 complex workflow automation final projects',
      ],
    },
    tags: ['n8n', 'Flowise', 'Groq', 'RAG', 'Telegram', 'Notion'],
  },
  {
    id: 'si-fullstack',
    period: 'Sep – Des 2025',
    title: {
      id: 'Studi Independen - Fullstack Web Developer',
      en: 'Independent Study - Fullstack Web Developer',
    },
    organization: 'Nurul Fikri Academy',
    description: {
      id: 'Program studi independen fullstack web development dengan React dan Laravel, menghasilkan final project Gizimon MBG.',
      en: 'Fullstack web development independent study program with React and Laravel, producing the Gizimon MBG final project.',
    },
    responsibilities: {
      id: [
        'Pengembangan frontend dengan React dan Tailwind CSS',
        'Pengembangan backend dengan Laravel',
        'Manajemen database MySQL',
        'Final project: Gizimon MBG sebagai PM & Frontend Developer',
      ],
      en: [
        'Frontend development with React and Tailwind CSS',
        'Backend development with Laravel',
        'MySQL database management',
        'Final project: Gizimon MBG as PM & Frontend Developer',
      ],
    },
    tags: ['React', 'Laravel', 'Tailwind CSS', 'MySQL', 'Git'],
  },
  {
    id: 'pkl-gunanusa',
    period: 'Okt – Des 2022',
    title: {
      id: 'Praktik Kerja Lapangan - Departemen LQA',
      en: 'Industrial Internship - LQA Department',
    },
    organization: 'PT Gunanusa Eramandiri',
    description: {
      id: 'Praktik kerja lapangan di departemen Laboratory Quality Assurance (LQA) dengan hasil penilaian BAIK.',
      en: 'Industrial internship in the Laboratory Quality Assurance (LQA) department with a GOOD assessment result.',
    },
    responsibilities: {
      id: [
        'Quality assurance dan pengujian laboratorium',
        'Dokumentasi prosedur dan standar kualitas',
        'Analisis data kualitas produk',
      ],
      en: [
        'Quality assurance and laboratory testing',
        'Documentation of procedures and quality standards',
        'Product quality data analysis',
      ],
    },
    tags: ['Quality Assurance', 'Laboratory', 'Documentation'],
  },
];
