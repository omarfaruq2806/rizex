import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'RizeX — High Velocity Digital Agency & Milestone Platform';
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
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 80% 20%, rgba(255, 165, 0, 0.22), transparent 50%), #080402',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              padding: '8px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(255, 165, 0, 0.45)',
              background: 'rgba(255, 165, 0, 0.12)',
              color: '#FFA500',
              fontSize: '18px',
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            RIZEX DIGITAL AGENCY
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: '62px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              maxWidth: '980px',
            }}
          >
            High Velocity Digital Products &amp;{' '}
            <span style={{ color: '#FFA500' }}>Milestone Delivery</span>
          </div>
          <div
            style={{
              fontSize: '26px',
              color: 'rgba(245, 247, 250, 0.78)',
              maxWidth: '880px',
              lineHeight: 1.4,
            }}
          >
            Custom Next.js Web Apps • UI/UX Systems • AI Automation • Escrow-Protected Milestones
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '24px',
            fontSize: '20px',
            color: 'rgba(245, 247, 250, 0.65)',
          }}
        >
          <span>www.rizexdigital.com</span>
          <span style={{ color: '#FFA500', fontWeight: 700 }}>
            support@rizexdigital.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
