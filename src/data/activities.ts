export interface ActivityItem {
  id: string;
  title: string;
  organization: string;
  role: 'Semifinalist' | 'Participant' | 'Competitor';
  period: string;
  description: string;
  tags: string[];
  highlight?: string;
  proofUrl?: string;
  proofLabel?: string;
}

export const activitiesData: ActivityItem[] = [
  {
    id: 'competitive-programming',
    title: 'Competitive Programming',
    organization: 'Codeforces & LeetCode',
    role: 'Competitor',
    period: '2024 — Present',
    description:
      'Codeforces Specialist (peak rating 1449), Rank 239 in Codeforces Round 1118 (Div. 2), and 500+ algorithmic problems solved across Codeforces and LeetCode.',
    tags: ['Graphs', 'Dynamic Programming', 'Data Structures'],
    highlight: 'Peak 1449 · Rank 239 (CF Round 1118 Div. 2) · 500+ Solved',
    proofUrl: 'https://codeforces.com/profile/avinashcodes_19',
    proofLabel: 'Verify on Codeforces',
  },
  {
    id: 'accenture-innovation-challenge',
    title: 'Accenture AI Innovation Challenge',
    organization: 'Accenture',
    role: 'Semifinalist',
    period: '2024',
    description:
      'Advanced to the semifinals designing an applied AI system workflow and technical architecture for a real-world problem statement.',
    tags: ['System Design', 'Applied AI', 'Architecture'],
    highlight: 'Semifinalist',
  },
  {
    id: 'amazon-ml-challenge',
    title: 'Amazon ML Challenge',
    organization: 'Amazon',
    role: 'Participant',
    period: '2024',
    description:
      'Built feature extraction and predictive modeling pipelines in Python under inference-time constraints.',
    tags: ['Machine Learning', 'Python', 'Feature Engineering'],
    highlight: 'Participant',
  },
];
