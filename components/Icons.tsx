import React from 'react';

export function BrandLogo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const color = variant === 'light' ? '#f5f1e8' : '#1b241d';
  const subColor = variant === 'light' ? 'rgba(245, 241, 232, 0.78)' : '#323c34';
  const strokeColor = variant === 'light' ? '#e5c16d' : '#1b241d';

  return (
    <div className={`brand-logo brand-logo--${variant}`}>
      {/* Minimalist 3-peak mountain crest */}
      <svg
        width="74"
        height="22"
        viewBox="0 0 96 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="brand-crest"
      >
        <path
          d="M8 25L30 8L41 17L52 4L73 21L80 15L90 25"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M52 4L57 12L49 16"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.72"
        />
        <path
          d="M30 8L34 15"
          stroke={strokeColor}
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <span className="brand-title" style={{ color }}>
        THE MIST
      </span>
      <span className="brand-subtitle" style={{ color: subColor }}>
        MOUNTAIN RETREAT
      </span>
      <span className="brand-location" style={{ color: subColor }}>
        <span className="brand-rule" style={{ background: subColor }} />
        KERALA
        <span className="brand-rule" style={{ background: subColor }} />
      </span>
    </div>
  );
}

export function GoldBrushDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      width="84"
      height="8"
      viewBox="0 0 84 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`gold-brush ${className}`}
    >
      <path
        d="M1 5.2C18 2.4 45 1.8 83 3.4"
        stroke="url(#goldBrushGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="goldBrushGrad" x1="1" y1="4" x2="83" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c9993c" />
          <stop offset="55%" stopColor="#e5c16d" />
          <stop offset="100%" stopColor="#c9993c" stopOpacity="0.18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ArrowRightIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.5 9H14.5M14.5 9L10 4.5M14.5 9L10 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14.5 9H3.5M3.5 9L8 4.5M3.5 9L8 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDownIcon({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M3.2 5.2L7 9L10.8 5.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.8 13.8L17.5 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function PlayCircleIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeWidth="1.2" opacity="0.88" />
      <path d="M13.5 11.5L21 16L13.5 20.5V11.5Z" fill="currentColor" />
    </svg>
  );
}

export function MouseScrollIcon() {
  return (
    <svg width="20" height="30" viewBox="0 0 20 30" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="18" height="28" rx="9" stroke="currentColor" strokeWidth="1.3" opacity="0.9" />
      <line x1="10" y1="7" x2="10" y2="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="scroll-dot" />
    </svg>
  );
}

export function BedIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 18V9.5C3 8.67 3.67 8 4.5 8H19.5C20.33 8 21 8.67 21 9.5V18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M3 15H21" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 12H10.5V15H6V12Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M13.5 12H18V15H13.5V12Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M5 18V20M19 18V20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.5 9.5H20.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 3.2V6.5M16 3.2V6.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="8.5" cy="13.5" r="1" fill="currentColor" />
      <circle cx="12" cy="13.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="13.5" r="1" fill="currentColor" />
      <circle cx="8.5" cy="17" r="1" fill="currentColor" />
      <circle cx="12" cy="17" r="1" fill="currentColor" />
    </svg>
  );
}

export function GuestsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9.5" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 19C4 15.96 6.46 13.5 9.5 13.5C12.54 13.5 15 15.96 15 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16.5" cy="9.5" r="2.2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M15.8 14C18.1 14.3 20 16.2 20 18.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/* Welcome Section Gold Line-Art Icons */
export function TeaLeavesGoldIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path
        d="M21 34C21 25 24 18 33 12C33 21 28 28 21 28"
        stroke="#b58632"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M21 28L28 19" stroke="#b58632" strokeWidth="1.35" strokeLinecap="round" />
      <path
        d="M21 31C21 25 18 20 11 17C11 23 15 28 21 28"
        stroke="#b58632"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M21 28L15.5 22.5" stroke="#b58632" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M21 34V37" stroke="#b58632" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  );
}

export function PanoramicViewsGoldIcon() {
  return (
    <svg width="58" height="52" viewBox="0 0 52 44" fill="none" aria-hidden="true">
      <path
        d="M5 32L19 14L27 24L33 17L47 32"
        stroke="#b58632"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 21L19 24L23 20" stroke="#b58632" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="38" cy="12" r="2.6" stroke="#b58632" strokeWidth="1.45" />
      <path d="M9 36H43" stroke="#b58632" strokeWidth="1.3" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function PrivatePoolsGoldIcon() {
  return (
    <svg width="54" height="52" viewBox="0 0 46 44" fill="none" aria-hidden="true">
      <path
        d="M23 10C26 15 27.5 20 23 27C18.5 20 20 15 23 10Z"
        stroke="#b58632"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M23 27C27.5 23 32 19 34 14C34 21 30.5 26 23 27Z"
        stroke="#b58632"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M23 27C18.5 23 14 19 12 14C12 21 15.5 26 23 27Z"
        stroke="#b58632"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M23 27C29 27 35 24 38 20C37 26 32 30 23 30C14 30 9 26 8 20C11 24 17 27 23 27Z"
        stroke="#b58632"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M11 35C14 33.4 17 33.4 20 35C23 36.6 26 36.6 29 35C32 33.4 34 33.4 36 34.5"
        stroke="#b58632"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NatureExpGoldIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <path
        d="M14 33C13 22 20 11 32 9C33 21 26 31 14 33Z"
        stroke="#b58632"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11 36L28 15" stroke="#b58632" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18 27H24M21 22V17" stroke="#b58632" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

/* Experience Card Crisp White Line-Art Icons */
export function ExpTeaIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M15 26C15 19 18 12 25 8C25 15 21 21 15 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 23C15 18 12 14 7 12C7 17 10 21 15 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 21L21 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function ExpDiningIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M9 7H14L13.5 13.5C13.3 15.2 12 16.5 10.5 16.5C9 16.5 7.7 15.2 7.5 13.5L9 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M10.5 16.5V24M8 24H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M18 7H23L24.5 13.5C24.3 15.2 23 16.5 21.5 16.5C20 16.5 18.7 15.2 18.5 13.5L18 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M21.5 16.5V24M19 24H24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function ExpSpaIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M7 18C7 22.5 11 25 16 25C21 25 25 22.5 25 18H7Z" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
      <path d="M16 14C17.8 11.8 18 9 16 7C14 9 14.2 11.8 16 14Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 15C11 12.8 10 11.2 8.5 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M20 15C21 12.8 22 11.2 23.5 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function ExpTrailsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5 24L13 12L18 19L22 14L28 24" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 24C14 22 16 21 15 19" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

export function GoldLeafEmblem() {
  return (
    <svg width="36" height="32" viewBox="0 0 38 34" fill="none" aria-hidden="true">
      <path
        d="M19 28C19 19 22 12 31 6C31 15 26 22 19 22"
        fill="url(#leafFill)"
        stroke="#b88c3b"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 25C19 19 16 14 9 11C9 17 13 22 19 22"
        fill="url(#leafFill2)"
        stroke="#b88c3b"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M19 28V31" stroke="#b88c3b" strokeWidth="1.4" strokeLinecap="round" />
      <defs>
        <linearGradient id="leafFill" x1="19" y1="6" x2="31" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8c87a" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#b88c3b" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="leafFill2" x1="9" y1="11" x2="19" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8c87a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#b88c3b" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
  );
}
