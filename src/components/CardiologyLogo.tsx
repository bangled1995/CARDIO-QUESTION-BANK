import React from 'react';

interface CardiologyLogoProps {
  className?: string;
}

/**
 * Custom Cardiology Masterclass Emblem
 * Stylised anatomical heart outline integrated with a crisp ECG P-QRS-T waveform.
 */
export function CardiologyLogo({ className = 'w-8 h-8' }: CardiologyLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Clean clinical shield backdrop */}
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        className="fill-[#0B1F3A] dark:fill-[#102A4C] stroke-slate-800/30 dark:stroke-slate-600/40"
        strokeWidth="1.25"
      />
      {/* Stylised Heart Silhouette */}
      <path
        d="M20 31.2C19.6 30.9 10.2 24.4 9.5 16.9C9.1 12.9 12.1 10 15.6 10C17.8 10 19.3 11.2 20 12.6C20.7 11.2 22.2 10 24.4 10C27.9 10 30.9 12.9 30.5 16.9C29.8 24.4 20.4 30.9 20 31.2Z"
        className="stroke-white/90"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Integrated ECG P-QRS-T Waveform in Subtle Crimson */}
      <path
        d="M6.5 20.2H12.2L14 18.4L15.6 20.2H17.1L18.5 23.4L20.3 14.3L22.2 24.6L23.7 20.2H25.3L27.1 18.3L28.8 20.2H33.5"
        className="stroke-[#FB7185]"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
