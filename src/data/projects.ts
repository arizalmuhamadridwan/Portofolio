// ═══════════════════════════════════════════════════════
// PROJECT DATA — All content sourced from provided assets
// ═══════════════════════════════════════════════════════

import { Locale } from './translations';

export type ProjectCategory = 'web' | 'ai-automation' | 'ui-ux';

export interface ProjectImage {
  src: string;
  alt: Record<Locale, string>;
  caption?: Record<Locale, string>;
}

export interface ProjectData {
  id: string;
  title: string;
  subtitle: Record<Locale, string>;
  category: ProjectCategory;
  featured: boolean;
  role: Record<Locale, string>;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  thumbnail: string;
  images: ProjectImage[];
  problem: Record<Locale, string>;
  solution: Record<Locale, string>;
  technology: Record<Locale, string>;
  implementation: Record<Locale, string>;
  result: Record<Locale, string>;
}

export const featuredProjects: ProjectData[] = [
  // ═══════════════════════════════════════════════════════
  // GIZIMON MBG — Full-width featured (Web)
  // ═══════════════════════════════════════════════════════
  {
    id: 'gizimon',
    title: 'Gizimon MBG',
    subtitle: {
      id: 'Simulasi Sistem Distribusi Makanan Bergizi Gratis',
      en: 'Free Nutritious Food Distribution System Simulation',
    },
    category: 'web',
    featured: true,
    role: {
      id: 'Project Manager & Frontend Developer · Integrasi AI Automation',
      en: 'Project Manager & Frontend Developer · AI Automation Integration',
    },
    stack: ['React', 'Laravel', 'Tailwind CSS'],
    liveUrl: 'https://gizimon-sibm3.karyakreasi.id/',
    thumbnail: '/projects/gizimon/1 Landing page.png',
    images: [
      { src: '/projects/gizimon/1 Landing page.png', alt: { id: 'Landing page utama Gizimon', en: 'Gizimon main landing page' } },
      { src: '/projects/gizimon/2 Landing page.png', alt: { id: 'Landing page - bagian kedua', en: 'Landing page - second section' } },
      { src: '/projects/gizimon/3 Landing page.png', alt: { id: 'Landing page - bagian ketiga', en: 'Landing page - third section' } },
      { src: '/projects/gizimon/4 Landing page.png', alt: { id: 'Landing page - bagian keempat', en: 'Landing page - fourth section' } },
      { src: '/projects/gizimon/5 Landing page.png', alt: { id: 'Landing page - bagian kelima', en: 'Landing page - fifth section' } },
      { src: '/projects/gizimon/6 Landing page.png', alt: { id: 'Landing page - bagian keenam', en: 'Landing page - sixth section' } },
      { src: '/projects/gizimon/7 Landing page.png', alt: { id: 'Landing page - bagian ketujuh', en: 'Landing page - seventh section' } },
      { src: '/projects/gizimon/8 Landing page.png', alt: { id: 'Landing page - bagian kedelapan', en: 'Landing page - eighth section' } },
      { src: '/projects/gizimon/9 Landing page.png', alt: { id: 'Landing page - bagian kesembilan', en: 'Landing page - ninth section' } },
      { src: '/projects/gizimon/10 Landing page.png', alt: { id: 'Landing page - bagian kesepuluh', en: 'Landing page - tenth section' } },
      { src: '/projects/gizimon/11 Landing page.png', alt: { id: 'Landing page - bagian kesebelas', en: 'Landing page - eleventh section' } },
      { src: '/projects/gizimon/12 Login.png', alt: { id: 'Halaman Login Gizimon', en: 'Gizimon Login page' } },
      { src: '/projects/gizimon/13 Admin.png', alt: { id: 'Dashboard Admin - ringkasan', en: 'Admin Dashboard - overview' } },
      { src: '/projects/gizimon/14 Admin.png', alt: { id: 'Dashboard Admin - data pengguna', en: 'Admin Dashboard - user data' } },
      { src: '/projects/gizimon/15 Admin.png', alt: { id: 'Dashboard Admin - pengaturan', en: 'Admin Dashboard - settings' } },
      { src: '/projects/gizimon/16 Admin.png', alt: { id: 'Dashboard Admin - laporan', en: 'Admin Dashboard - reports' } },
      { src: '/projects/gizimon/17 Admin.png', alt: { id: 'Dashboard Admin - manajemen', en: 'Admin Dashboard - management' } },
      { src: '/projects/gizimon/18 Admin.png', alt: { id: 'Dashboard Admin - monitoring', en: 'Admin Dashboard - monitoring' } },
      { src: '/projects/gizimon/19 Admin Sekolah.png', alt: { id: 'Dashboard Admin Sekolah', en: 'School Admin Dashboard' } },
      { src: '/projects/gizimon/20 Admin Sekolah.png', alt: { id: 'Admin Sekolah - detail data', en: 'School Admin - data detail' } },
      { src: '/projects/gizimon/21 Admin Penyedia.png', alt: { id: 'Dashboard Admin Penyedia', en: 'Provider Admin Dashboard' } },
      { src: '/projects/gizimon/22 Admin Penyedia.png', alt: { id: 'Admin Penyedia - kelola data', en: 'Provider Admin - manage data' } },
      { src: '/projects/gizimon/23 Admin Penyedia.png', alt: { id: 'Admin Penyedia - detail', en: 'Provider Admin - detail' } },
      { src: '/projects/gizimon/24 Admin Pengawas.png', alt: { id: 'Dashboard Admin Pengawas', en: 'Supervisor Admin Dashboard' } },
      { src: '/projects/gizimon/25 Admin Pengawas.png', alt: { id: 'Admin Pengawas - monitoring', en: 'Supervisor Admin - monitoring' } },
      { src: '/projects/gizimon/26 Admin Pengawas.png', alt: { id: 'Admin Pengawas - verifikasi', en: 'Supervisor Admin - verification' } },
      { src: '/projects/gizimon/27 Admin Pengawas.png', alt: { id: 'Admin Pengawas - laporan', en: 'Supervisor Admin - report' } },
    ],
    problem: {
      id: 'Program Makanan Bergizi Gratis (MBG) membutuhkan sistem digital untuk mengelola distribusi makanan ke sekolah-sekolah secara efisien. Sebagai final project akademik di NF Academy (Studi Independen Fullstack Web Developer), tim kami membangun simulasi sistem informasi yang merepresentasikan proses distribusi MBG bertema Kota Depok.',
      en: 'The Free Nutritious Food (MBG) program needs a digital system to efficiently manage food distribution to schools. As an academic final project at NF Academy (Independent Study Fullstack Web Developer), our team built an information system simulation representing the MBG distribution process themed around Depok City.',
    },
    solution: {
      id: 'Sistem web multi-role dengan 4 level akses: Administrator (pengelolaan menyeluruh), Admin Sekolah (penerimaan distribusi), Admin Penyedia (pengelolaan pasokan), dan Admin Pengawas (monitoring & verifikasi). Dilengkapi landing page publik informatif dan chatbot AI untuk customer service.',
      en: 'Multi-role web system with 4 access levels: Administrator (overall management), School Admin (distribution reception), Provider Admin (supply management), and Supervisor Admin (monitoring & verification). Complemented with an informative public landing page and AI chatbot for customer service.',
    },
    technology: {
      id: 'Frontend dibangun dengan React dan Tailwind CSS untuk antarmuka responsif. Backend menggunakan Laravel sebagai API server. Integrasi AI automation untuk chatbot customer service yang membantu pengguna memahami program dan navigasi sistem.',
      en: 'Frontend built with React and Tailwind CSS for responsive interface. Backend uses Laravel as API server. AI automation integration for customer service chatbot that helps users understand the program and navigate the system.',
    },
    implementation: {
      id: 'Sebagai Project Manager, saya mengoordinasikan tim dan timeline pengembangan. Sebagai Frontend Developer, saya membangun komponen UI utama termasuk landing page 11-section, halaman login, dan seluruh dashboard per role. Tambahan kontribusi pada integrasi AI automation untuk fitur chatbot.',
      en: "As Project Manager, I coordinated the team and development timeline. As Frontend Developer, I built core UI components including the 11-section landing page, login page, and all role-based dashboards. Additional contribution on AI automation integration for the chatbot feature.",
    },
    result: {
      id: 'Berhasil menyelesaikan final project dengan sistem berjalan penuh di environment staging. Sistem mendemonstrasikan alur distribusi lengkap dari penyedia ke sekolah dengan monitoring oleh pengawas.',
      en: 'Successfully completed the final project with a fully running system on staging environment. The system demonstrates the complete distribution flow from provider to school with supervisor monitoring.',
    },
  },

  // ═══════════════════════════════════════════════════════
  // n8n AI AUTOMATION WORKFLOWS — Grouped (AI Automation)
  // ═══════════════════════════════════════════════════════
  {
    id: 'n8n-workflows',
    title: 'AI Automation Workflows',
    subtitle: {
      id: '3 Final Project + Proyek Nyata n8n',
      en: '3 Final Projects + Real-World n8n Project',
    },
    category: 'ai-automation',
    featured: true,
    role: {
      id: 'AI & Workflow Automation Engineer',
      en: 'AI & Workflow Automation Engineer',
    },
    stack: ['n8n', 'Telegram', 'Notion', 'Groq', 'Google Drive', 'Gmail', 'Supabase'],
    thumbnail: '/projects/n8n/Final Project Workflow 1.jpeg',
    images: [
      { src: '/projects/n8n/Final Project Workflow 1.jpeg', alt: { id: 'Asisten Kebijakan Pengeluaran - workflow utama', en: 'Spending Policy Assistant - main workflow' }, caption: { id: 'Final Project 1: Asisten Kebijakan Pengeluaran - Chatbot RAG Telegram dengan AI Agent, Groq LLM, dan Notion sebagai knowledge base', en: 'Final Project 1: Spending Policy Assistant - Telegram RAG Chatbot with AI Agent, Groq LLM, and Notion as knowledge base' } },
      { src: '/projects/n8n/Final Project Workflow 2.png', alt: { id: 'Sistem Reimbursement Multi-Kategori', en: 'Multi-Category Reimbursement System' }, caption: { id: 'Final Project 2: Sistem Reimbursement Multi-Kategori - Pipeline paralel untuk 5 kategori (Travel, Makan, Software, Peralatan, Umum) dengan Google Drive, Notion, dan Gmail', en: 'Final Project 2: Multi-Category Reimbursement System - Parallel pipelines for 5 categories (Travel, Food, Software, Equipment, General) with Google Drive, Notion, and Gmail' } },
      { src: '/projects/n8n/Final Project Workflow 3.jpeg', alt: { id: 'Approval & Notifikasi Reimbursement', en: 'Reimbursement Approval & Notification' }, caption: { id: 'Final Project 3: Approval & Notifikasi Reimbursement - Webhook-triggered approval flow dengan Notion lookup dan conditional routing (Approve/Reject)', en: 'Final Project 3: Reimbursement Approval & Notification - Webhook-triggered approval flow with Notion lookup and conditional routing (Approve/Reject)' } },
    ],
    problem: {
      id: 'Proses manual seperti reimbursement, pencarian SOP perusahaan, dan pelaporan keuangan memakan waktu dan rawan kesalahan. Perusahaan (Javier) membutuhkan chatbot yang bisa menjawab pertanyaan kebijakan pengeluaran secara otomatis berbasis dokumen resmi.',
      en: 'Manual processes like reimbursement, company SOP searches, and financial reporting are time-consuming and error-prone. The company (Javier) needed a chatbot that can automatically answer spending policy questions based on official documents.',
    },
    solution: {
      id: 'Membangun ekosistem workflow n8n yang mencakup: (1) Chatbot RAG berbasis Telegram yang terhubung dengan Notion sebagai knowledge base dan Groq sebagai LLM, (2) Sistem reimbursement multi-kategori otomatis dengan upload file dan notifikasi email, (3) Approval workflow dengan conditional routing untuk proses persetujuan.',
      en: 'Built an n8n workflow ecosystem covering: (1) Telegram-based RAG Chatbot connected to Notion as knowledge base and Groq as LLM, (2) Automatic multi-category reimbursement system with file upload and email notification, (3) Approval workflow with conditional routing for the approval process.',
    },
    technology: {
      id: 'n8n sebagai orchestrator utama. Telegram Trigger untuk input pengguna. Notion sebagai database dan knowledge base. Groq (LLM) untuk pemrosesan bahasa alami di AI Agent. Google Drive untuk penyimpanan file. Gmail untuk notifikasi otomatis. Supabase sebagai vector store untuk RAG memory.',
      en: 'n8n as main orchestrator. Telegram Trigger for user input. Notion as database and knowledge base. Groq (LLM) for natural language processing in AI Agent. Google Drive for file storage. Gmail for automatic notifications. Supabase as vector store for RAG memory.',
    },
    implementation: {
      id: 'Final Project 1 menggunakan arsitektur multi-branch: Telegram Trigger → Switch routing → Notion queries → AI Agent (Groq + Memory) → formatted response. Final Project 2 membangun 5 pipeline paralel (Travel/Makan/Software/Peralatan/Umum). Final Project 3 menghubungkan Webhook → Notion lookup → conditional routing (Approve/Reject) → Gmail + Notion update.',
      en: 'Final Project 1 uses multi-branch architecture: Telegram Trigger → Switch routing → Notion queries → AI Agent (Groq + Memory) → formatted response. Final Project 2 builds 5 parallel pipelines (Travel/Food/Software/Equipment/General). Final Project 3 connects Webhook → Notion lookup → conditional routing (Approve/Reject) → Gmail + Notion update.',
    },
    result: {
      id: 'Chatbot RAG berhasil menjawab pertanyaan kebijakan pengeluaran dengan akurasi tinggi. Sistem reimbursement mengotomasi seluruh alur dari pengajuan hingga notifikasi. Workflow berjalan di production untuk kebutuhan perusahaan.',
      en: 'RAG Chatbot successfully answers spending policy questions with high accuracy. The reimbursement system automates the entire flow from submission to notification. Workflows run in production for company needs.',
    },
  },

  // ═══════════════════════════════════════════════════════
  // MATHVERSE — Figma UI/UX Design Highlight
  // ═══════════════════════════════════════════════════════
  {
    id: 'mathverse',
    title: 'MathVerse',
    subtitle: {
      id: 'Aplikasi Edukasi Matematika - UI/UX Design',
      en: 'Math Education App - UI/UX Design',
    },
    category: 'ui-ux',
    featured: true,
    role: {
      id: 'UI/UX Designer',
      en: 'UI/UX Designer',
    },
    stack: ['Figma'],
    thumbnail: '/projects/figma/MathVerse.png',
    images: [
      { src: '/projects/figma/MathVerse.png', alt: { id: 'MathVerse - seluruh screen UI/UX', en: 'MathVerse - all UI/UX screens' } },
    ],
    problem: {
      id: 'Pembelajaran matematika membutuhkan antarmuka digital yang interaktif dan mudah digunakan oleh siswa berbagai jenjang (SD 1-7). Dibutuhkan desain yang menyeimbangkan fungsionalitas edukatif dengan pengalaman pengguna yang menyenangkan.',
      en: 'Math learning needs an interactive and user-friendly digital interface for students across various levels (Grade 1-7). A design was needed that balances educational functionality with an enjoyable user experience.',
    },
    solution: {
      id: 'Merancang aplikasi mobile edukasi matematika dengan desain berbasis tema biru yang konsisten. Mencakup screen Welcome, pemilihan kelas (SD 1-7), pembahasan materi, dashboard siswa, tutorial interaktif, dan fitur chat untuk bantuan.',
      en: 'Designed a mobile math education app with consistent blue-themed design. Covers Welcome screen, class selection (Grade 1-7), material discussion, student dashboard, interactive tutorials, and chat feature for assistance.',
    },
    technology: {
      id: 'Seluruh desain dikerjakan di Figma dengan component system yang terstruktur, auto-layout untuk responsivitas, dan prototype interaktif.',
      en: 'All design work done in Figma with structured component system, auto-layout for responsiveness, and interactive prototyping.',
    },
    implementation: {
      id: 'Desain mencakup puluhan screen: Welcome flow, seleksi jenjang SD, halaman pembahasan per topik, dashboard progres siswa, tutorial step-by-step, dan fitur chat. Setiap screen mengikuti design system yang konsisten dengan warna, tipografi, dan spacing yang seragam.',
      en: "Design covers dozens of screens: Welcome flow, grade level selection, topic discussion pages, student progress dashboard, step-by-step tutorials, and chat feature. Each screen follows a consistent design system with uniform colors, typography, and spacing.",
    },
    result: {
      id: 'Menghasilkan desain komprehensif yang siap untuk handoff ke developer, dengan seluruh screen terorganisir dan design system yang jelas.',
      en: 'Produced a comprehensive design ready for developer handoff, with all screens organized and a clear design system.',
    },
  },
];

export const otherProjects: ProjectData[] = [
  // ── Membuku (Web) ──
  {
    id: 'membuku',
    title: 'Membuku',
    subtitle: {
      id: 'Platform Buku Digital',
      en: 'Digital Book Platform',
    },
    category: 'web',
    featured: false,
    role: { id: 'Fullstack Developer', en: 'Fullstack Developer' },
    stack: ['Laravel'],
    thumbnail: '/projects/membuku/1.png',
    images: Array.from({ length: 16 }, (_, i) => {
      const num = i < 9 ? i + 1 : i + 1;
      // File naming: 1.png, 2.png, 4.png (no 3), 5-17.png
      const fileNames = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
      return {
        src: `/projects/membuku/${fileNames[i]}.png`,
        alt: { id: `Membuku - screen ${i + 1}`, en: `Membuku - screen ${i + 1}` },
      };
    }),
    problem: { id: 'Dibutuhkan platform digital untuk membaca dan mengelola koleksi buku secara online.', en: 'A digital platform was needed for reading and managing book collections online.' },
    solution: { id: 'Membangun platform web "Membuku" dengan fitur Home, About Us, Library, dan sistem Login untuk manajemen koleksi buku.', en: 'Built "Membuku" web platform with Home, About Us, Library, and Login system for book collection management.' },
    technology: { id: 'Dibangun dengan framework Laravel untuk backend dan rendering view.', en: 'Built with Laravel framework for backend and view rendering.' },
    implementation: { id: 'Implementasi mencakup landing page informatif, halaman perpustakaan dengan daftar buku, dan sistem autentikasi pengguna.', en: 'Implementation covers informative landing page, library page with book listing, and user authentication system.' },
    result: { id: 'Platform berjalan penuh dengan fitur CRUD buku dan manajemen pengguna.', en: 'Fully running platform with book CRUD and user management features.' },
  },

  // ── Payplan (Web) ──
  {
    id: 'payplan',
    title: 'PayPlan',
    subtitle: {
      id: 'Aplikasi Manajemen Keuangan',
      en: 'Financial Management App',
    },
    category: 'web',
    featured: false,
    role: { id: 'Frontend Developer', en: 'Frontend Developer' },
    stack: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: '/projects/payplan/1 Landing Page.jpeg',
    images: Array.from({ length: 10 }, (_, i) => {
      const names = [
        '1 Landing Page', '2 Landing Page', '3 Landing Page',
        '4 Landing Page', '5 Landing Page', '6 Landing Page',
        '7 Admin', '8 Admin', '9 Admin', '10 Admin',
      ];
      return {
        src: `/projects/payplan/${names[i]}.jpeg`,
        alt: { id: `PayPlan - ${names[i]}`, en: `PayPlan - ${names[i]}` },
      };
    }),
    problem: { id: 'Manajemen keuangan pribadi membutuhkan antarmuka yang mudah digunakan untuk mengatur perencanaan keuangan.', en: 'Personal financial management needs an easy-to-use interface for financial planning.' },
    solution: { id: 'Membangun "PayPlan" — aplikasi keuangan dengan landing page informatif dan dashboard admin untuk pengelolaan data keuangan.', en: 'Built "PayPlan" — a finance app with informative landing page and admin dashboard for financial data management.' },
    technology: { id: 'Dibangun dengan HTML, CSS, dan JavaScript murni tanpa framework.', en: 'Built with pure HTML, CSS, and JavaScript without frameworks.' },
    implementation: { id: 'Landing page 6-section dengan desain responsif berwarna pink-ungu. Dashboard admin untuk pengelolaan data pengguna dan keuangan.', en: '6-section landing page with pink-purple responsive design. Admin dashboard for user and financial data management.' },
    result: { id: 'Aplikasi berjalan dengan landing page yang menarik dan dashboard admin fungsional.', en: 'Working application with attractive landing page and functional admin dashboard.' },
  },


  // ── O-PUS (Figma) ──
  {
    id: 'opus',
    title: 'O-PUS',
    subtitle: {
      id: 'Aplikasi Layanan Ride & Service - UI/UX Design',
      en: 'Ride & Service App - UI/UX Design',
    },
    category: 'ui-ux',
    featured: false,
    role: { id: 'UI/UX Designer', en: 'UI/UX Designer' },
    stack: ['Figma'],
    thumbnail: '/projects/figma/O-PUS.png',
    images: [
      { src: '/projects/figma/O-PUS.png', alt: { id: 'O-PUS - seluruh screen', en: 'O-PUS - all screens' } },
    ],
    problem: { id: 'Merancang pengalaman pengguna lengkap untuk aplikasi ride-hailing dan layanan multi-fungsi.', en: 'Designing complete user experience for a multi-function ride-hailing and service app.' },
    solution: { id: 'Desain komprehensif mencakup flow Login, Registrasi, Ride/Order, Chat, History, Profile, Payment, Mall, dan Health.', en: 'Comprehensive design covering Login, Registration, Ride/Order, Chat, History, Profile, Payment, Mall, and Health flows.' },
    technology: { id: 'Figma dengan component library, auto-layout, dan interactive prototype.', en: 'Figma with component library, auto-layout, and interactive prototype.' },
    implementation: { id: 'Puluhan screen mencakup seluruh user journey dari onboarding hingga transaksi, dengan desain bertema biru yang konsisten.', en: 'Dozens of screens covering the entire user journey from onboarding to transactions, with consistent blue-themed design.' },
    result: { id: 'Desain lengkap siap untuk pengembangan, mencakup semua user flow utama.', en: 'Complete design ready for development, covering all main user flows.' },
  },

  // ── Pelayanan RT (Figma) ──
  {
    id: 'pelayanan-rt',
    title: 'Pelayanan RT',
    subtitle: {
      id: 'Aplikasi Layanan Komunitas - UI/UX Design',
      en: 'Community Service App - UI/UX Design',
    },
    category: 'ui-ux',
    featured: false,
    role: { id: 'UI/UX Designer', en: 'UI/UX Designer' },
    stack: ['Figma'],
    thumbnail: '/projects/figma/Pelayanan RT.png',
    images: [
      { src: '/projects/figma/Pelayanan RT.png', alt: { id: 'Pelayanan RT - seluruh screen', en: 'Pelayanan RT - all screens' } },
    ],
    problem: { id: 'Komunitas RT membutuhkan platform digital untuk mengelola data warga, pengaduan, dan jadwal kegiatan.', en: 'RT community needs a digital platform for managing resident data, complaints, and activity schedules.' },
    solution: { id: 'Desain aplikasi mobile dengan fitur OTP login, data warga, saran/pengaduan, jadwal kegiatan, dan notifikasi.', en: 'Mobile app design with OTP login, resident data, suggestions/complaints, activity schedules, and notifications.' },
    technology: { id: 'Figma dengan desain bertema hijau yang hangat, mencerminkan kesan komunitas.', en: 'Figma with warm green-themed design, reflecting community feel.' },
    implementation: { id: 'Screen mencakup flow OTP, home dashboard, detail warga, form pengaduan/saran, jadwal kegiatan, dan pengelolaan data.', en: 'Screens cover OTP flow, home dashboard, resident details, complaint/suggestion forms, activity schedules, and data management.' },
    result: { id: 'Desain selesai dengan identitas visual yang unik dan terpisah dari proyek Figma lainnya.', en: 'Design completed with unique visual identity separate from other Figma projects.' },
  },
  // ── n8n Workflows ──
  ...[
    { name: 'Chatbot RAG Supabase + Memory', image: '/projects/n8n/Chatbot rag database by Supabase serta memory.png' },
    { name: 'Asisten Jual Beli Saham', image: '/projects/n8n/Asisten Jual Beli Saham.png' },
    { name: 'Analisis Sentimen & Rekapitulasi', image: '/projects/n8n/Analisis Sentimen dan Rekapitulasi otomatis.png' },
    { name: 'Generator Prompt, Gambar & Video', image: '/projects/n8n/Generator Prompt, Gambar, dan Video.png' },
    { name: 'Laporan Bulanan Otomatis', image: '/projects/n8n/Laporan Bulanan Otomatis.png' },
    { name: 'Laporan Pasar Saham', image: '/projects/n8n/Laporan Pasar Saham Otomatis.png' },
    { name: 'Otomatisasi Sheets & Trello', image: '/projects/n8n/Otomatisasi Laporan Shets dan Trello.png' },
    { name: 'Penilai CV Otomatis', image: '/projects/n8n/Penilai CV otmatis.png' },
    { name: 'Pengajuan & Penilaian CV', image: '/projects/n8n/Pengajuan dan Penilaian CV.png' },
    { name: 'Pencatat Tagihan Otomatis', image: '/projects/n8n/Pencatat Tagihan Otomatis.png' },
    { name: 'Penyedia Informasi Otomatis', image: '/projects/n8n/Penyedia Informasi Otomatis.png' },
    { name: 'Simple Chatbot RAG', image: '/projects/n8n/Simple chatbot RAG.png' },
    { name: 'Pengirim Email Otomatis', image: '/projects/n8n/Pengirim email otomatis.png' },
    { name: 'Laporan Verifikasi Keuangan', image: '/projects/n8n/Laporan Verifikasi Keuangan Otomatis.png' },
    { name: 'Review CV Otomatis', image: '/projects/n8n/Otomatisasi riview cv dengan syarat yang dibutuhkan.png' }
  ].map((wf, i) => ({
    id: `n8n-wf-${i}`,
    title: wf.name,
    subtitle: { id: 'AI Automation Workflow', en: 'AI Automation Workflow' },
    category: 'ai-automation' as ProjectCategory,
    featured: false,
    role: { id: 'AI Automation Engineer', en: 'AI Automation Engineer' },
    stack: ['n8n', 'AI'],
    thumbnail: wf.image,
    images: [{ src: wf.image, alt: { id: wf.name, en: wf.name } }],
    problem: { id: 'Otomatisasi proses bisnis dan integrasi AI.', en: 'Business process automation and AI integration.' },
    solution: { id: `Membangun workflow: ${wf.name}`, en: `Built workflow: ${wf.name}` },
    technology: { id: 'Dibangun menggunakan n8n.', en: 'Built using n8n.' },
    implementation: { id: 'Implementasi workflow dari trigger hingga action selesai.', en: 'Workflow implementation from trigger to completion.' },
    result: { id: 'Workflow berjalan otomatis di background.', en: 'Workflow runs automatically in background.' }
  })),
];

