'use client';

import React, { useState } from 'react';
import { ExternalLink, Globe, Sparkles } from 'lucide-react';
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

  const canVisit = isReadyStatus && order.targetUrl.startsWith('http');

  return (
    <div className="group/thumb rounded-2xl border border-pink-200/90 dark:border-slate-700 overflow-hidden bg-[#FFFDF9] dark:bg-slate-950 shadow-[0_6px_18px_rgba(255,107,149,0.08)]">
      {/* Sleek pastel mini browser bar */}
      <div className="px-3 py-1.5 bg-gradient-to-r from-[#FFF1F5] via-[#FEF9C3]/70 to-[#ECFDF5] dark:from-slate-800 dark:to-slate-800 border-b border-pink-100 dark:border-slate-700 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#FF6B95]" />
          <span className="w-2 h-2 rounded-full bg-[#FACC15]" />
          <span className="w-2 h-2 rounded-full bg-[#8FD9B6]" />
        </div>
        <span className="text-[9.5px] font-mono font-bold text-slate-600 dark:text-slate-300 truncate">
          {order.targetUrl !== '-'
            ? order.targetUrl.replace('https://', '')
            : `${order.storeName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.pages.dev`}
        </span>
        <Globe className="w-3 h-3 text-[#5CA984] shrink-0" />
      </div>

      {/* Preview body */}
      {hasLiveUrl && thumbUrl && !imgError ? (
        <div className="relative h-44 sm:h-48 w-full bg-pink-50/40 dark:bg-slate-900 overflow-hidden">
          <img
            src={thumbUrl}
            alt={`Preview ${order.storeName}`}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/thumb:scale-105"
          />
          {canVisit && (
            <a
              href={order.targetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-end justify-end p-2.5"
            >
              <span className="px-3 py-1 rounded-full bg-white/95 text-[#FF6B95] text-[10.5px] font-bold inline-flex items-center gap-1 shadow-sm">
                <span>Kunjungi Web</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </a>
          )}
        </div>
      ) : (
        <div className="h-36 sm:h-40 w-full bg-gradient-to-br from-[#FFF1F5] via-[#FEF9C3]/60 to-[#ECFDF5] dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center p-3 text-center gap-1.5">
          <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-800 border border-pink-200 shadow-xs flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-[#FF6B95]" />
          </div>
          <p className="font-fun font-bold text-xs text-[#0F172A] dark:text-white line-clamp-1">
            {order.storeName}
          </p>
          <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            {order.status === 'live'
              ? 'Website Live ✨'
              : order.status === 'building'
              ? 'Sedang didesain...'
              : 'Menunggu antrean...'}
          </span>
        </div>
      )}
    </div>
  );
}
