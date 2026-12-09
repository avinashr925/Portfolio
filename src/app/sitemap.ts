import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/config/site';
import { projectsConfig } from '@/config/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  if (!base) return [];

  const now = new Date();

  const projectRoutes: MetadataRoute.Sitemap = projectsConfig.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: project.featured ? 0.9 : 0.7,
  }));

  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${base}/recruiter`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...projectRoutes,
  ];
}
