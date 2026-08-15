// ═══════════════════════════════════════════════════════
// SKILLS DATA — Grouped exactly as CV
// ═══════════════════════════════════════════════════════

export interface SkillGroup {
  category: string;
  icon: string; // emoji icon
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: '🎨',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Vite'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    skills: ['PHP', 'Laravel', 'MySQL'],
  },
  {
    category: 'Tools',
    icon: '🛠️',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Antigravity'],
  },
  {
    category: 'UI/UX',
    icon: '✏️',
    skills: ['Figma'],
  },
  {
    category: 'Business Systems',
    icon: '📊',
    skills: ['Odoo ERP', 'OrangeHRM'],
  },
  {
    category: 'AI Tools',
    icon: '🤖',
    skills: ['Flowise', 'n8n'],
  },
];
