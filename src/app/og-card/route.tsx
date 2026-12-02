// @polsia:user-owned — custom 1200x630 social preview for the Inflow Desk brand.
import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    <div
      style={{
        alignItems: 'center',
        backgroundColor: '#14293A',
        color: '#F8F4EB',
        display: 'flex',
        height: '100%',
        overflow: 'hidden',
        padding: '56px 64px',
        position: 'relative',
        width: '100%',
      }}
    >
      <div
        style={{
          border: '1px solid #3F5661',
          borderRadius: 24,
          height: 492,
          position: 'absolute',
          right: 40,
          top: 40,
          width: 492,
        }}
      />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          justifyContent: 'space-between',
          position: 'relative',
          width: 610,
          zIndex: 2,
        }}
      >
        <div style={{ alignItems: 'center', display: 'flex', gap: 16 }}>
          <svg
            aria-hidden="true"
            height="54"
            viewBox="0 0 32 32"
            width="54"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect fill="#1C3A4D" height="32" rx="7" width="32" />
            <path
              d="M5 9h7a5 5 0 0 1 5 5v3a5 5 0 0 0 5 5h4"
              fill="none"
              stroke="#F8F4EB"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3.2"
            />
            <path
              d="m22 18 4 4-4 4"
              fill="none"
              stroke="#D47A4B"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3.2"
            />
          </svg>
          <span style={{ color: '#F8F4EB', fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>
            inflow desk
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              color: '#E8A174',
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 3,
            }}
          >
            ATLANTA METRO · HVAC + PLUMBING
          </div>
          <div
            style={{
              color: '#FFF9EF',
              display: 'flex',
              fontSize: 58,
              fontWeight: 700,
              letterSpacing: -1.2,
              lineHeight: 1.02,
            }}
          >
            AI text answering for the jobs that cannot wait.
          </div>
          <div style={{ color: '#CFD9D9', fontSize: 23, lineHeight: 1.35 }}>
            24/7 customer intake. Clear job summaries. The owner decides the next step.
          </div>
        </div>
        <div style={{ color: '#D7DFDC', fontSize: 18, letterSpacing: 1.5 }}>
          INFLOWDESK · ATLANTA, GEORGIA
        </div>
      </div>
      <div
        style={{
          alignItems: 'center',
          display: 'flex',
          height: 360,
          justifyContent: 'center',
          position: 'absolute',
          right: 72,
          top: 128,
          width: 452,
        }}
      >
        <svg
          aria-hidden="true"
          height="360"
          viewBox="0 0 452 360"
          width="452"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M18 180h99"
            fill="none"
            stroke="#D47A4B"
            strokeLinecap="round"
            strokeWidth="10"
          />
          <path
            d="M117 180h48a22 22 0 0 0 22-22v-72a22 22 0 0 1 22-22h8"
            fill="none"
            stroke="#D47A4B"
            strokeLinecap="round"
            strokeWidth="10"
          />
          <path
            d="M117 180h48a22 22 0 0 1 22 22v72a22 22 0 0 0 22 22h8"
            fill="none"
            stroke="#78AFC4"
            strokeLinecap="round"
            strokeWidth="10"
          />
          <rect fill="#F8F4EB" height="104" rx="14" width="218" x="232" y="30" />
          <rect fill="#F8F4EB" height="104" rx="14" width="218" x="232" y="226" />
          <rect fill="#A64F2A" height="104" rx="14" width="9" x="232" y="30" />
          <rect fill="#367F9C" height="104" rx="14" width="9" x="232" y="226" />
          <circle cx="82" cy="180" fill="#F8F4EB" r="30" />
          <path
            d="M67 180h30m-11-11 11 11-11 11"
            fill="none"
            stroke="#14293A"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          <circle cx="216" cy="180" fill="#14293A" r="34" stroke="#D47A4B" strokeWidth="7" />
          <path
            d="M201 180h30m-11-11 11 11-11 11"
            fill="none"
            stroke="#F8F4EB"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
        </svg>
        <div
          style={{
            color: '#813719',
            display: 'flex',
            flexDirection: 'column',
            fontSize: 13,
            fontWeight: 700,
            gap: 7,
            left: 250,
            lineHeight: 1.2,
            position: 'absolute',
            top: 50,
            width: 185,
          }}
        >
          <span style={{ color: '#A64F2A', fontSize: 11, letterSpacing: 1.1 }}>URGENT · HEAT</span>
          <span style={{ color: '#14293A', fontSize: 16 }}>No heat · 2:14 AM</span>
        </div>
        <div
          style={{
            color: '#1D6278',
            display: 'flex',
            flexDirection: 'column',
            fontSize: 13,
            fontWeight: 700,
            gap: 7,
            left: 250,
            lineHeight: 1.2,
            position: 'absolute',
            top: 247,
            width: 185,
          }}
        >
          <span style={{ fontSize: 11, letterSpacing: 1.1 }}>ROUTINE · COOLING</span>
          <span style={{ color: '#14293A', fontSize: 16 }}>AC tune-up · next week</span>
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
