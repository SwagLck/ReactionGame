function Svg({ viewBox, className, children }) {
  return (
    <svg viewBox={viewBox} fill="none" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export function ArrowLeftIcon({ className = 'size-4' }) {
  return (
    <Svg viewBox="0 0 16 16" className={className}>
      <path
        d="M15 8H1M8 1L1 8L8 15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PauseIcon({ className = 'h-4.25 w-2.75' }) {
  return (
    <Svg viewBox="0 0 11 17" className={className}>
      <path
        d="M1.3 1.3V15.3M9.3 1.3V15.3"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CloseIcon({ className = 'size-3.75' }) {
  return (
    <Svg viewBox="0 0 15 15" className={className}>
      <path
        d="M1.1 1.1L13.1 13.1M13.1 1.1L1.1 13.1"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PlayIcon({ className = 'h-4.5 w-3.75' }) {
  return (
    <Svg viewBox="0 0 15 18" className={className}>
      <path
        d="M1 1L14 9L1 17V1Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BoltIcon({ className = 'h-5 w-3.75' }) {
  return (
    <Svg viewBox="0 0 15 20" className={className}>
      <path d="M9 0L0 12H7L6 20L15 8H8L9 0Z" fill="currentColor" />
    </Svg>
  );
}

export function RefreshIcon({ className = '' }) {
  return (
    <svg
      width="18"
      height="19"
      viewBox="0 0 18 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M17.0001 8.24764C16.8477 6.63499 16.2094 5.10656 15.1696 3.86454C14.1298 2.62251 12.7374 1.7254 11.1767 1.29186C9.61593 0.858318 7.96035 0.908778 6.4289 1.43656C4.89746 1.96435 3.56232 2.94459 2.60006 4.24764M1.00006 10.2476C1.1524 11.8603 1.79069 13.3887 2.83052 14.6307C3.87035 15.8728 5.26271 16.7699 6.82345 17.2034C8.3842 17.637 10.0398 17.5865 11.5712 17.0587C13.1027 16.5309 14.4378 15.5507 15.4001 14.2476M17.0001 1.24764V6.24764H12.0001M1.00006 17.2476V12.2476H6.00006"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon({ className = '' }) {
  return (
    <svg
      width="17"
      height="13"
      viewBox="0 0 17 13"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M1.19995 6.7002L5.69995 11.2002L15.2 1.2002"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}