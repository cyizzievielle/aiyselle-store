'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MASCOT_LINES = [
  'Ready 24/7 ♡',
  'Proses 5–10 mnt ⚡',
  'Full Garansi ✨',
  'Klik aku lagi! 🍓',
  'Mulai Rp 1k aja 🌸',
];

export function AiyselleMascot({ compact = false }: { compact?: boolean }) {
  const [tapCount, setTapCount] = useState(0);
  const [bouncing, setBouncing] = useState(false);

  const handleTap = () => {
    setTapCount((c) => c + 1);
    setBouncing(true);
    setTimeout(() => setBouncing(false), 380);
  };

  const line = MASCOT_LINES[tapCount % MASCOT_LINES.length];

  return (
    <motion.button
      type="button"
      onClick={handleTap}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.92 }}
      animate={bouncing ? { y: [0, -8, 0], rotate: [0, -5, 5, 0] } : {}}
      transition={{ duration: 0.35 }}
      title="Klik maskot Aiyselle!"
      className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-pink-200 dark:border-slate-700 shadow-[0_4px_14px_rgba(255,107,149,0.14)] cursor-pointer select-none group"
    >
      {/* Cute Strawberry Bunny SVG Mascot */}
      <svg
        viewBox="0 0 44 44"
        className={`${compact ? 'w-7 h-7' : 'w-9 h-9'} shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        {/* Ears */}
        <ellipse cx="15" cy="11" rx="4.2" ry="9" transform="rotate(-10 15 11)" fill="#FFC2D9" stroke="#FF6B95" strokeWidth="1.5" />
        <ellipse cx="29" cy="11" rx="4.2" ry="9" transform="rotate(10 29 11)" fill="#FFC2D9" stroke="#FF6B95" strokeWidth="1.5" />
        <ellipse cx="15" cy="11.5" rx="2" ry="5.5" transform="rotate(-10 15 11.5)" fill="#FFF1F5" />
        <ellipse cx="29" cy="11.5" rx="2" ry="5.5" transform="rotate(10 29 11.5)" fill="#FFF1F5" />
        {/* Head */}
        <circle cx="22" cy="26" r="13" fill="#FFFDF9" stroke="#FF6B95" strokeWidth="1.8" />
        {/* Cheeks */}
        <ellipse cx="14" cy="28" rx="2.6" ry="1.5" fill="#FF9EBB" opacity="0.7" />
        <ellipse cx="30" cy="28" rx="2.6" ry="1.5" fill="#FF9EBB" opacity="0.7" />
        {/* Eyes */}
        {tapCount % 2 === 1 ? (
          <>
            <path d="M15.5 24.5c1-1.3 2.5-1.3 3.5 0" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M25 24.5c1-1.3 2.5-1.3 3.5 0" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="17" cy="24.5" r="1.7" fill="#0F172A" />
            <circle cx="27" cy="24.5" r="1.7" fill="#0F172A" />
            <circle cx="17.6" cy="23.9" r="0.6" fill="#FFFFFF" />
            <circle cx="27.6" cy="23.9" r="0.6" fill="#FFFFFF" />
          </>
        )}
        {/* Cute Smile */}
        <path d="M20.2 27.8c.8 1 2.8 1 3.6 0" stroke="#FF6B95" strokeWidth="1.6" strokeLinecap="round" />
        {/* Tiny Matcha Ribbon */}
        <circle cx="22" cy="14.5" r="2.2" fill="#8FD9B6" stroke="#5CA984" strokeWidth="1.2" />
      </svg>

      <div className="text-left pr-1">
        <AnimatePresence mode="wait">
          <motion.span
            key={line}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="block text-[10.5px] font-black text-[#FF6B95] whitespace-nowrap"
          >
            {line}
          </motion.span>
        </AnimatePresence>
        <span className="block text-[9px] font-bold text-slate-400">
          Tap maskot ✨
        </span>
      </div>
    </motion.button>
  );
}

export function HubAssetIcon({ kind }: { kind: 'apps' | 'discord' | 'website' | 'game' }) {
  if (kind === 'apps') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="30" height="30" rx="10" fill="#FFF1F5" stroke="#FBCFE8" strokeWidth="1.5" />
        <path d="M18 8l2.5 5.8L26.5 16l-6 2.2L18 24l-2.5-5.8L9.5 16l6-2.2L18 8Z" fill="#FF6B95" />
        <circle cx="26" cy="10" r="2.2" fill="#8FD9B6" />
      </svg>
    );
  }
  if (kind === 'discord') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="30" height="30" rx="10" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1.5" />
        <rect x="9" y="11" width="18" height="14" rx="6" fill="#5865F2" />
        <circle cx="14.5" cy="18" r="2" fill="#FFFFFF" />
        <circle cx="21.5" cy="18" r="2" fill="#FFFFFF" />
      </svg>
    );
  }
  if (kind === 'website') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="30" height="30" rx="10" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
        <rect x="8" y="10" width="20" height="16" rx="4" fill="#FFFFFF" stroke="#5CA984" strokeWidth="1.6" />
        <path d="M8 15h20" stroke="#A7F3D0" strokeWidth="1.5" />
        <circle cx="11.5" cy="12.5" r="1" fill="#FF6B95" />
        <circle cx="14.5" cy="12.5" r="1" fill="#FBBF24" />
        <rect x="11.5" y="18" width="13" height="4.5" rx="2" fill="#FF85A9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="30" height="30" rx="10" fill="#FEFCE8" stroke="#FDE68A" strokeWidth="1.5" />
      <rect x="8" y="13" width="20" height="11" rx="5.5" fill="#8FD9B6" stroke="#5CA984" strokeWidth="1.5" />
      <path d="M13 16v5M10.5 18.5h5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="22.5" cy="17.5" r="1.3" fill="#FF6B95" />
      <circle cx="24.5" cy="20" r="1.3" fill="#FEF08A" />
    </svg>
  );
}
