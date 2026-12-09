import { profile } from './profile';
import { isEmailConfigured, isValidExternalUrl } from './site';

export interface SocialItem {
  id: string;
  name: string;
  url: string;
  icon: 'github' | 'linkedin' | 'leetcode' | 'codeforces' | 'hackerrank' | 'mail';
  label: string;
  external: boolean;
  isConfigured: boolean;
}

export function getSocials(): SocialItem[] {
  return [
    {
      id: 'github',
      name: 'GitHub',
      url: profile.socials.github,
      icon: 'github',
      label: 'View GitHub Profile',
      external: true,
      isConfigured: isValidExternalUrl(profile.socials.github),
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      url: profile.socials.linkedin,
      icon: 'linkedin',
      label: 'Connect on LinkedIn',
      external: true,
      isConfigured: isValidExternalUrl(profile.socials.linkedin),
    },
    {
      id: 'leetcode',
      name: 'LeetCode',
      url: profile.socials.leetcode,
      icon: 'leetcode',
      label: 'View LeetCode Profile',
      external: true,
      isConfigured: isValidExternalUrl(profile.socials.leetcode),
    },
    {
      id: 'codeforces',
      name: 'Codeforces',
      url: profile.socials.codeforces,
      icon: 'codeforces',
      label: 'View Codeforces Profile',
      external: true,
      isConfigured: isValidExternalUrl(profile.socials.codeforces),
    },
    {
      id: 'hackerrank',
      name: 'HackerRank',
      url: profile.socials.hackerrank,
      icon: 'hackerrank',
      label: 'View HackerRank Profile',
      external: true,
      isConfigured: isValidExternalUrl(profile.socials.hackerrank),
    },
    {
      id: 'email',
      name: 'Email',
      url: isEmailConfigured() ? `mailto:${profile.socials.email}` : '',
      icon: 'mail',
      label: 'Send Email',
      external: false,
      isConfigured: isEmailConfigured(),
    },
  ];
}

export const socialsConfig = getSocials();

export function getConfiguredSocials(): SocialItem[] {
  return getSocials().filter((item) => item.isConfigured);
}
