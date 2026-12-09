import type { MetadataRoute } from 'next';
import { profile } from '@/config/profile';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${profile.displayName} — Portfolio`,
    short_name: profile.displayName,
    description: profile.summary,
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0d11',
    theme_color: '#10b981',
    icons: [
      {
        src: '/icon',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
