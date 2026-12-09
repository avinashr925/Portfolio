import { profile } from './profile';

export const siteConfig = {
  name: profile.displayName,
  title: profile.meta.title,
  description: profile.meta.description,
  url: profile.meta.url,
  creator: profile.displayName,
  keywords: [
    'Avinash Gumma',
    'Gumma Avinash',
    'AI Engineer',
    'Software Engineer',
    'IIT Patna',
    'Computer Science',
    'Machine Learning',
    'Full Stack Developer',
    'Next.js',
    'TypeScript',
    'Portfolio',
  ],
} as const;

export function getSiteUrl(): string | undefined {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv && isValidExternalUrl(fromEnv)) return fromEnv.replace(/\/$/, '');
  const fromProfile = profile.meta.url?.trim();
  if (fromProfile && isValidExternalUrl(fromProfile)) return fromProfile.replace(/\/$/, '');
  if (process.env.VERCEL_URL) {
    const vercelUrl = `https://${process.env.VERCEL_URL.trim()}`;
    if (isValidExternalUrl(vercelUrl)) return vercelUrl.replace(/\/$/, '');
  }
  return undefined;
}

export function isValidExternalUrl(url?: string | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed === '/') return false;

  const placeholders = [
    'GITHUB_URL',
    'LINKEDIN_URL',
    'LEETCODE_URL',
    'CODEFORCES_URL',
    'HACKERRANK_URL',
    'EMAIL_ADDRESS',
    'LIVE_URL',
    'RESUME_URL',
    'TODO',
    'EXAMPLE.COM',
  ];

  const upper = trimmed.toUpperCase();
  for (const placeholder of placeholders) {
    if (upper.includes(placeholder)) return false;
  }

  try {
    if (trimmed.startsWith('mailto:')) {
      const email = trimmed.replace(/^mailto:/i, '').split('?')[0]?.trim() ?? '';
      return isValidEmail(email);
    }
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidEmail(email?: string | null): boolean {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (!trimmed || trimmed.toUpperCase().includes('EMAIL_ADDRESS')) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function isResumeConfigured(): boolean {
  if (!profile.resume.available) return false;
  const url = profile.resume.url?.trim();
  if (!url) return false;
  if (url.startsWith('/') && !url.includes('_URL')) return true;
  return isValidExternalUrl(url);
}

export function isEmailConfigured(): boolean {
  return isValidEmail(profile.socials.email);
}
