interface VoltNestLogoProps {
  variant?: 'dark' | 'light';
}

export function VoltNestLogo({ variant = 'dark' }: VoltNestLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          fill={isLight ? '#133159' : '#0B1F3A'}
        />
        <path
          d="M6.5 14.5L16 6.5L25.5 14.5V24.5C25.5 25.0523 25.0523 25.5 24.5 25.5H7.5C6.94772 25.5 6.5 25.0523 6.5 24.5V14.5Z"
          stroke="#38BDF8"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M17.2 11.5L13.2 17H16.4L14.8 22L19.2 16.2H15.9L17.2 11.5Z"
          fill="#FFFFFF"
        />
      </svg>
      <span
        className={`text-xl font-bold tracking-tight whitespace-nowrap ${
          isLight ? 'text-white' : 'text-navy-900'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        VoltNest
      </span>
    </span>
  );
}
