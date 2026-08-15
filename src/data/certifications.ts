// ═══════════════════════════════════════════════════════
// CERTIFICATIONS DATA — From provided certificate assets
// ═══════════════════════════════════════════════════════

import { Locale } from './translations';

export interface CertificationData {
  id: string;
  name: Record<Locale, string>;
  issuer: string;
  year: string;
  file?: string;
  type: 'pdf' | 'image';
}

export const certifications: CertificationData[] = [
  {
    id: 'bnsp-web-dev',
    name: {
      id: 'Sertifikasi Nasional Junior Web Developer',
      en: 'National Certification - Junior Web Developer',
    },
    issuer: 'BNSP via LSP Teknologi Digital',
    year: '2026',
    file: '/certificates/bnsp_Arizal Muhamad Ridwan.pdf',
    type: 'pdf',
  },
  {
    id: 'asean-ai',
    name: {
      id: 'AI Ready ASEAN (12-hours AI Learning Modules)',
      en: 'AI Ready ASEAN (12-hours AI Learning Modules)',
    },
    issuer: 'ASEAN Foundation & Google.org',
    year: '2026',
    file: '/certificates/ASEAN FOUNDATION.pdf',
    type: 'pdf',
  },
  {
    id: 'n8n-essentials',
    name: {
      id: 'Essentials: Your First Workflows (N8N101)',
      en: 'Essentials: Your First Workflows (N8N101)',
    },
    issuer: 'n8n Academy',
    year: '2026',
    file: '/certificates/n8n N8N101 Certificate _ n8n.pdf',
    type: 'pdf',
  },
  {
    id: 'n8n-integration',
    name: {
      id: 'Integrasi: API & Alur Kerja Terhubung (N8N102)',
      en: 'Integration: APIs & Connected Workflows (N8N102)',
    },
    issuer: 'n8n Academy',
    year: '2026',
    file: '/certificates/Sertifikat n8n N8N102 _ n8n.pdf',
    type: 'pdf',
  },
  {
    id: 'nf-fullstack',
    name: {
      id: 'Studi Independen Fullstack Web Developer',
      en: 'Independent Study - Fullstack Web Developer',
    },
    issuer: 'Nurul Fikri Academy',
    year: '2025',
    file: '/experience/Sertifikat Arizal Muhamad Ridwan - SIB  Fullstack Web Developer - NF Academy.pdf',
    type: 'pdf',
  },
  {
    id: 'nf-ai',
    name: {
      id: 'Studi Independen AI for Business',
      en: 'Independent Study - AI for Business',
    },
    issuer: 'Nurul Fikri Academy',
    year: '2026',
    file: '/experience/Sertifikat Arizal Muhamad Ridwan - Studi Independen  AI for Business - NF Academy.pdf',
    type: 'pdf',
  },
  {
    id: 'fcc-rwd',
    name: {
      id: 'Responsive Web Design Certification',
      en: 'Responsive Web Design Certification',
    },
    issuer: 'freeCodeCamp',
    year: '2026',
    file: '/certificates/Freecodecamp Sertifikat RWD.png',
    type: 'image',
  },
  {
    id: 'fcc-python',
    name: {
      id: 'Scientific Computing with Python Certification',
      en: 'Scientific Computing with Python Certification',
    },
    issuer: 'freeCodeCamp',
    year: '2026',
    file: '/certificates/Freecodecamp Sertifikat Phyton.png',
    type: 'image',
  },
];
