export interface Skill {
  name: string;
  projects: string[]; // Must match project slugs in projectsConfig
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: 'LANGUAGES',
    skills: [
      { name: 'TypeScript', projects: ['staysmart', 'ai-career-copilot', 'tradeflow'] },
      { name: 'Python', projects: ['moviemind'] },
      { name: 'C', projects: ['simplex-assembler-emulator'] },
    ],
  },
  {
    name: 'FRONTEND',
    skills: [
      { name: 'Next.js', projects: ['staysmart', 'ai-career-copilot'] },
      { name: 'React', projects: ['staysmart', 'ai-career-copilot', 'tradeflow'] },
      { name: 'Tailwind CSS', projects: ['staysmart'] },
    ],
  },
  {
    name: 'BACKEND & DATA',
    skills: [
      { name: 'Node.js', projects: ['staysmart', 'ai-career-copilot', 'tradeflow'] },
      { name: 'Express.js', projects: ['staysmart', 'ai-career-copilot', 'tradeflow'] },
      { name: 'MongoDB', projects: ['staysmart', 'ai-career-copilot'] },
      { name: 'Redis', projects: ['ai-career-copilot'] },
      { name: 'Socket.IO', projects: ['staysmart'] },
    ],
  },
  {
    name: 'APPLIED AI & INFRA',
    skills: [
      { name: 'TF-IDF & Cosine', projects: ['ai-career-copilot', 'moviemind'] },
      { name: 'Scikit-learn', projects: ['moviemind'] },
      { name: 'Gemini API', projects: ['staysmart'] },
      { name: 'Docker', projects: ['staysmart', 'ai-career-copilot'] },
      { name: 'Jest', projects: ['ai-career-copilot'] },
    ],
  },
];

export const allSkills = skillCategories.flatMap((cat) => cat.skills);
