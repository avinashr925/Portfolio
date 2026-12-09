import { ImageResponse } from 'next/og';
import { profile } from '@/config/profile';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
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
          <span>AVINASH.G</span>
          <span style={{ color: '#a1a1aa' }}>IIT PATNA CSE (2024–2028)</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08 }}>
            {profile.displayName}
          </div>
          <div style={{ fontSize: 30, color: '#a1a1aa', lineHeight: 1.35 }}>
            {profile.heroHeadline}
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
          <span>StaySmart · AI Career Copilot · Simplex Assembler &amp; Emulator</span>
          <span style={{ color: '#34d399' }}>CF 1449 · 500+ Solved</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
