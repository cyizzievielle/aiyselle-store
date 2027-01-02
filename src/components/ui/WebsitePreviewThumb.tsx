'use client';

import React, { useState } from 'react';
import { Globe, Sparkles } from 'lucide-react';
import type { WebsiteOrder } from '@/lib/website-orders-data';

const LOCAL_PREVIEW_IDS = new Set([
  'web-001',
  'web-002',
  'web-003',
  'web-004',
  'web-005',
  'web-006',
  'web-008',
  'web-009',
  'web-010',
  'web-011',
  'web-012',
]);

export default function WebsitePreviewThumb({ order }: { order: WebsiteOrder }) {
  const [imgError, setImgError] = useState(false);
  const lowerId = order.id.toLowerCase();
  const isReadyStatus = order.status === 'live' || order.status === 'preview';
  const isLocalPreview = isReadyStatus && LOCAL_PREVIEW_IDS.has(lowerId);
  const hasLiveUrl = (isReadyStatus && order.targetUrl.startsWith('http')) || isLocalPreview;
  const thumbUrl = isLocalPreview
    ? `/images/previews/${lowerId}.png`
    : hasLiveUrl
    ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(order.targetUrl)}?w=640`
    : '';

  return (
    <div className="rounded-2xl border-2 border-[#1E293B] overflow-hidden bg-[#FFFDF9] dark:bg-slate-950 shadow-[2px_2px_0px_#74B483]">
      {/* Cute mini browser bar */}
      <div className="px-2.5 py-1.5 bg-gradient-to-r from-[#FCE7F3] via-[#FEF9C3] to-[#DCFCE7] dark:from-slate-800 dark:to-slate-800 border-b border-[#1E293B]/20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#FF6B95]" />
          <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
          <span className="w-2 h-2 rounded-full bg-[#74B483]" />
        </div>
        <span className="text-[9.5px] font-mono font-bold text-slate-600 dark:text-slate-300 truncate">
          {order.targetUrl !== '-'
            ? order.targetUrl.replace('https://', '')
            : `${order.storeName.toLowerCase().replace(/\s+/g, '-')}.pages.dev`}
        </span>
        <Globe className="w-3 h-3 text-[#74B483] shrink-0" />
      </div>

      {/* Preview body */}
      {hasLiveUrl && thumbUrl && !imgError ? (
        <div className="relative h-40 sm:h-44 w-full bg-pink-50/50 dark:bg-slate-900 overflow-hidden">
          <img
            src={thumbUrl}
            alt={`Preview ${order.storeName}`}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
          />
        </div>
      ) : (
        <div className="h-32 sm:h-36 w-full bg-gradient-to-br from-[#FFF1F5] via-[#FEFCE8] to-[#ECFDF5] dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center p-3 text-center gap-1.5">
          <div className="w-9 h-9 rounded-2xl bg-white dark:bg-slate-800 border-2 border-[#1E293B] shadow-[2px_2px_0px_#FF6B95] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#FF6B95]" />
          </div>
          <p className="font-fun font-bold text-xs text-[#0F172A] dark:text-white line-clamp-1">
            {order.storeName}
          </p>
          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            {order.status === 'live'
              ? 'Website Live ✨'
              : order.status === 'building'
              ? 'Sedang didesain... 🛠️'
              : 'Preview akan tampil saat live ✨'}
          </span>
        </div>
      )}
    </div>
  );
}
