import type { CSSProperties } from 'react';

export function LotusDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3.5 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent via-primary-border to-primary" />
      <svg
        width="34"
        height="22"
        viewBox="0 0 34 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-primary"
      >
        {/* Center lotus petal */}
        <path
          d="M17 2C14.6 6.2 14.3 11.4 17 16.5C19.7 11.4 19.4 6.2 17 2Z"
          fill="#CF36AD"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Inner side petals */}
        <path
          d="M16.5 16.3C11.8 14.4 9.5 9.8 10.6 5.4C13.7 7.6 15.6 11.4 16.5 16.3Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 16.3C22.2 14.4 24.5 9.8 23.4 5.4C20.3 7.6 18.4 11.4 17.5 16.3Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        {/* Outer graceful petals */}
        <path
          d="M15.8 16.8C10.5 17.4 6.1 14.7 4.5 10.6C8.5 10.6 12.2 12.6 15.8 16.8Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M18.2 16.8C23.5 17.4 27.9 14.7 29.5 10.6C25.5 10.6 21.8 12.6 18.2 16.8Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Base arc */}
        <path
          d="M10 19.2C14.2 17.9 19.8 17.9 24 19.2"
          stroke="#902078"
          strokeOpacity="0.5"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent via-primary-border to-primary" />
    </div>
  );
}

export function NilavilakkuLamp({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Subtle warm radial lamp aura */}
      <div className="pointer-events-none absolute -top-2 h-16 w-16 rounded-full bg-primary-light/65 blur-xl animate-lamp-glow" />
      <svg
        width="54"
        height="72"
        viewBox="0 0 54 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative"
      >
        {/* Soft center & side flames */}
        <g className="animate-flame-flicker">
          <path
            d="M27 4C24.8 8.3 24.4 11.4 27 14.2C29.6 11.4 29.2 8.3 27 4Z"
            fill="#E09F24"
          />
          <path
            d="M27 7.6C26 9.8 25.9 11.6 27 13.2C28.1 11.6 28 9.8 27 7.6Z"
            fill="#FFF6D6"
          />
          <path
            d="M14.2 16.4C12.9 19.1 12.7 21.1 14.4 22.8C16 21.1 15.8 19.1 14.2 16.4Z"
            fill="#E5A82E"
            fillOpacity="0.92"
          />
          <path
            d="M39.8 16.4C38.2 19.1 38 21.1 39.6 22.8C41.3 21.1 41.1 19.1 39.8 16.4Z"
            fill="#E5A82E"
            fillOpacity="0.92"
          />
        </g>

        {/* Kalasam finial */}
        <path
          d="M27 14.5C25.4 16.6 25 19.3 25.6 22.2H28.4C29 19.3 28.6 16.6 27 14.5Z"
          fill="#C9A227"
          stroke="#9A7616"
          strokeWidth="0.9"
        />
        <circle cx="27" cy="14" r="1.2" fill="#9A7616" />

        {/* Brass oil dish (thattu) */}
        <path
          d="M11 23.2H43C41.5 27.2 36.2 29.6 27 29.6C17.8 29.6 12.5 27.2 11 23.2Z"
          fill="#D4AF37"
          stroke="#9A7616"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 29.6H36.5L34.5 32.8H19.5L17.5 29.6Z"
          fill="#B68E1E"
          stroke="#8B6914"
          strokeWidth="0.9"
        />

        {/* Carved brass stem */}
        <path
          d="M25.2 32.8H28.8L30.2 57.5H23.8L25.2 32.8Z"
          fill="#C9A227"
          stroke="#8B6914"
          strokeWidth="1"
        />
        {/* Decorative rings on stem */}
        <ellipse cx="27" cy="39" rx="3.4" ry="1.2" fill="#DFC36A" stroke="#8B6914" strokeWidth="0.8" />
        <ellipse cx="27" cy="48" rx="3.8" ry="1.3" fill="#DFC36A" stroke="#8B6914" strokeWidth="0.8" />

        {/* Stepped pedestal base */}
        <path
          d="M18.5 57.5H35.5L38.5 62.2H15.5L18.5 57.5Z"
          fill="#D4AF37"
          stroke="#8B6914"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M13 62.2H41L42.5 66H11.5L13 62.2Z"
          fill="#B68E1E"
          stroke="#902078"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <line
          x1="9"
          y1="67.8"
          x2="45"
          y2="67.8"
          stroke="#E9A3DA"
          strokeOpacity="0.7"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function MandalaCorner({
  position,
  className = '',
}: {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}) {
  const rotationMap = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  };

  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none text-primary-border/75 ${rotationMap[position]} ${className}`}
    >
      <path
        d="M6 6H78C56 12 36 28 24 50C15 66 9 86 6 108V6Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.5"
      />
      <path
        d="M6 6C34 6 58 26 62 54C36 52 14 32 6 6Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M6 6C22 14 34 28 40 44"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 3"
      />
      <circle cx="24" cy="24" r="5" stroke="#CF36AD" strokeOpacity="0.32" strokeWidth="1" />
      <circle cx="24" cy="24" r="1.8" fill="currentColor" />
      <path
        d="M6 34C18 34 28 24 34 6"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <path
        d="M6 54C26 52 44 34 52 6"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

interface PetalSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  tint: string;
}

const PETALS: PetalSpec[] = [
  { left: '9%', size: 13, duration: '17s', delay: '0s', tint: '#FFFFFF' },
  { left: '24%', size: 11, duration: '21s', delay: '4s', tint: '#F5D7EE' },
  { left: '42%', size: 12, duration: '19s', delay: '8s', tint: '#FFFFFF' },
  { left: '66%', size: 14, duration: '22s', delay: '2s', tint: '#FDF2FA' },
  { left: '82%', size: 11, duration: '18s', delay: '6s', tint: '#FFFFFF' },
  { left: '92%', size: 12, duration: '20s', delay: '10s', tint: '#F5D7EE' },
];

export function FloatingJasminePetals() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => {
        const style: CSSProperties = {
          left: petal.left,
          top: '-24px',
          ['--petal-duration' as string]: petal.duration,
          ['--petal-delay' as string]: petal.delay,
        };

        return (
          <svg
            key={idx}
            width={petal.size}
            height={petal.size * 1.4}
            viewBox="0 0 14 20"
            fill="none"
            style={style}
            className="absolute animate-petal-float opacity-0"
          >
            <path
              d="M7 1C3.2 4.8 1.8 10.6 7 19C12.2 10.6 10.8 4.8 7 1Z"
              fill={petal.tint}
              stroke="#E9A3DA"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
          </svg>
        );
      })}
    </div>
  );
}
