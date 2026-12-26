'use client';

import React from 'react';

interface IconProps {
  className?: string;
}

export function StrawberryIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M8.5 6.5C6.5 4.2 9 2.5 12 4.5C15 2.5 17.5 4.2 15.5 6.5"
        fill="#4E7C59"
        stroke="#1E293B"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 20.5C8 20.5 5 15.8 5 11.2C5 7.9 7.7 6 12 6C16.3 6 19 7.9 19 11.2C19 15.8 16 20.5 12 20.5Z"
        fill="#FF6B95"
        stroke="#1E293B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="10.5" r="0.9" fill="#FFF1F5" />
      <circle cx="14.5" cy="10.5" r="0.9" fill="#FFF1F5" />
      <circle cx="12" cy="13.5" r="0.9" fill="#FFF1F5" />
      <circle cx="10" cy="16.2" r="0.8" fill="#FFF1F5" />
      <circle cx="14" cy="16.2" r="0.8" fill="#FFF1F5" />
    </svg>
  );
}

export function SparkleIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5L14.2 9.2L21 11.5L14.2 13.8L12 20.5L9.8 13.8L3 11.5L9.8 9.2L12 2.5Z"
        fill="#FDE047"
        stroke="#1E293B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RibbonHeartIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 20C12 20 4.5 15.2 4.5 9.6C4.5 7 6.5 5 9 5C10.5 5 11.5 5.8 12 6.8C12.5 5.8 13.5 5 15 5C17.5 5 19.5 7 19.5 9.6C19.5 15.2 12 20 12 20Z"
        fill="#FF6B95"
        stroke="#1E293B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M8.5 9.2C8.5 8.3 9.2 7.6 10.1 7.6" stroke="#FFF1F5" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MatchaLeafIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M19.5 4.5C12.5 4.5 6.5 8.5 5.5 16.5C13.5 17.5 19.5 12 19.5 4.5Z"
        fill="#4E7C59"
        stroke="#1E293B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M5 19L13.5 10.5" stroke="#1E293B" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function CrownBadgeIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 17.5L5 7.5L9.5 11.5L12 5.5L14.5 11.5L19 7.5L20.5 17.5H3.5Z"
        fill="#FACC15"
        stroke="#1E293B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <rect x="4" y="17.5" width="16" height="2.5" rx="1" fill="#FF6B95" stroke="#1E293B" strokeWidth="1.4" />
    </svg>
  );
}

export function MedalRankBadge({ rank }: { rank: number }) {
  const styles: Record<number, { bg: string; label: string }> = {
    1: { bg: 'bg-gradient-to-br from-amber-300 to-amber-500 text-[#1E293B]', label: '#1' },
    2: { bg: 'bg-gradient-to-br from-pink-200 to-[#FF6B95] text-white', label: '#2' },
    3: { bg: 'bg-gradient-to-br from-emerald-200 to-[#4E7C59] text-white', label: '#3' },
  };
  const current = styles[rank] || { bg: 'bg-slate-100 text-slate-700', label: `#${rank}` };

  return (
    <span
      className={`inline-flex items-center justify-center w-7 h-7 rounded-xl border-2 border-[#1E293B] shadow-[1.5px_1.5px_0px_#1E293B] font-fun font-black text-[11px] ${current.bg}`}
    >
      {current.label}
    </span>
  );
}

export function TelegramCustomIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 4.5L2.8 11.6C1.6 12.1 1.6 12.8 2.6 13.1L7.2 14.5L17.9 7.8C18.4 7.5 18.9 7.6 18.5 8L9.8 15.9L9.5 20.5C10 20.5 10.2 20.3 10.5 20L12.9 17.7L17.8 21.3C18.7 21.8 19.3 21.5 19.6 20.5L22.7 5.8C23 4.6 22.2 4 21 4.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
