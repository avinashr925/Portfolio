export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  period: string;
  location?: string;
  score?: string;
  expectedGraduation?: number;
  coursework?: string[];
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  proofUrl: string;
  proofLabel: string;
}

export interface SocialLinksConfig {
  github: string;
  githubUsername: string;
  linkedin: string;
  leetcode: string;
  codeforces: string;
  hackerrank: string;
  email: string;
}

export interface ProfileConfig {
  name: string;
  displayName: string;
  firstName: string;
  lastName: string;
  role: string;
  headline: string;
  heroHeadline: string;
  heroProofLine: string;
  tagline: string;
  bio: string;
  summary: string;
  education: {
    institution: string;
    degree: string;
    field: string;
    period: string;
    expectedGraduation: number;
    coursework: string[];
    secondary: EducationEntry;
  };
  stats: {
    problemsSolved: string;
    codeforcesRating: string;
    codeforcesRankTitle: string;
    contestRank: string;
    contestName: string;
    jeeRank: string;
    items: StatItem[];
  };
  socials: SocialLinksConfig;
  resume: {
    url: string;
    available: boolean;
  };
  meta: {
    title: string;
    description: string;
    url: string;
  };
}

export const profile: ProfileConfig = {
  name: 'Gumma Avinash',
  displayName: 'Avinash Gumma',
  firstName: 'Avinash',
  lastName: 'Gumma',
  role: 'Software & Applied AI Engineer',
  headline: 'B.Tech CSE, IIT Patna (2024–2028) · Full-Stack & Applied AI',
  heroHeadline: 'I build full-stack web products and deterministic retrieval systems.',
  heroProofLine:
    'Live: StaySmart · Codeforces Specialist (1449, Rank 239 in Round 1118 Div. 2) · IIT Patna CSE ’28',
  tagline:
    'Computer Science undergraduate at IIT Patna building full-stack TypeScript products, C systems tools, and TF-IDF retrieval pipelines.',
  bio: `I am Avinash Gumma, a B.Tech Computer Science and Engineering undergraduate at IIT Patna (2024–2028). I focus on full-stack web engineering, applied retrieval systems, and low-level C tooling.\n\nAcross projects, I prioritize verifiable engineering over buzzwords: deterministic fallbacks when external APIs are unconfigured, atomic database invariants for concurrent workflows, and automated test coverage.`,
  summary:
    'IIT Patna CSE (2024–2028) undergraduate building full-stack TypeScript web products, C systems software, and TF-IDF retrieval tools.',
  education: {
    institution: 'Indian Institute of Technology Patna',
    degree: 'B.Tech',
    field: 'Computer Science and Engineering',
    period: 'Aug 2024 — May 2028',
    expectedGraduation: 2028,
    coursework: [
      'Data Structures & Algorithms',
      'Probability & Statistics',
      'Artificial Intelligence',
      'Database Management Systems',
      'Digital Logic & Computer Organization (DLCO)',
      'Computer Architecture',
    ],
    secondary: {
      institution: 'Bhashyam Junior College, Guntur',
      degree: 'Class XII',
      field: 'Board of Intermediate Education, Andhra Pradesh',
      period: 'Jun 2022 — Mar 2024',
      score: '95.5%',
    },
  },
  stats: {
    problemsSolved: '500+',
    codeforcesRating: '1449',
    codeforcesRankTitle: 'Specialist',
    contestRank: '239',
    contestName: 'Codeforces Round 1118 (Div. 2)',
    jeeRank: 'OBC Rank 892',
    items: [
      {
        id: 'cf-rating',
        label: 'Codeforces Peak',
        value: '1449',
        detail: 'Specialist · Rank 239 in Codeforces Round 1118 (Div. 2)',
        proofUrl: 'https://codeforces.com/profile/avinashcodes_19',
        proofLabel: 'Codeforces profile',
      },
      {
        id: 'problems-solved',
        label: 'Problems Solved',
        value: '500+',
        detail: 'Across LeetCode and Codeforces',
        proofUrl: 'https://leetcode.com/u/avinashgumma/',
        proofLabel: 'LeetCode profile',
      },
      {
        id: 'jee-advanced',
        label: 'JEE Advanced',
        value: '892',
        detail: 'OBC Category Rank',
        proofUrl: '',
        proofLabel: '',
      },
    ],
  },
  socials: {
    github: 'https://github.com/avinashr925',
    githubUsername: 'avinashr925',
    linkedin: 'https://www.linkedin.com/in/gumma-avinash-694056317',
    leetcode: 'https://leetcode.com/u/avinashgumma/',
    codeforces: 'https://codeforces.com/profile/avinashcodes_19',
    hackerrank: '',
    email: 'avinashgumma1905@gmail.com',
  },
  resume: {
    url: '/resume.pdf',
    available: false, // Set to true once the raw PDF binary is placed at public/resume.pdf
  },
  meta: {
    title: 'Avinash Gumma — Software & Applied AI Engineer',
    description:
      'Portfolio of Avinash Gumma, B.Tech CSE student at IIT Patna (2024–2028). Full-stack TypeScript products, C systems software, and TF-IDF retrieval pipelines.',
    url: '',
  },
};
