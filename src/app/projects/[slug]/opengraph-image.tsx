import { ImageResponse } from 'next/og';
import { getProjectBySlug, projectsConfig } from '@/config/projects';
import { profile } from '@/config/profile';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export function generateStaticParams() {
  return projectsConfig.map((p) => ({ slug: p.slug }));
}

export default async function ProjectOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project ? project.title : profile.displayName;
  const category = project ? `${project.number} // ${project.category}` : profile.role;
  const summary = project ? project.outcome : profile.summary;
  const stack = project ? project.technologies.slice(0, 5).join(' · ') : 'IIT Patna CSE';

  return new ImageResponse(
    (
      <div
        style={{
          background: '#0b0d11',
          color: '#f4f4f5',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          border: '1px solid #1f242d',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            color: '#34d399',
          }}
        >
          <span>{category}</span>
          <span style={{ color: '#a1a1aa' }}>AVINASH.G</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08 }}>
            {title}
          </div>
          <div style={{ fontSize: 28, color: '#a1a1aa', lineHeight: 1.4 }}>
            {summary}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #1f242d',
            paddingTop: 28,
            fontSize: 20,
            color: '#a1a1aa',
          }}
        >
          <span>{stack}</span>
          <span style={{ color: '#f4f4f5' }}>{profile.displayName} · IIT Patna CSE</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
