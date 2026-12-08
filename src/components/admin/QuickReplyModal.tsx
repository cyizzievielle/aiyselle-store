'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { X, ExternalLink, Check, Copy, Sparkles } from 'lucide-react';

export default function QuickReplyModal() {
  const {
    quickReplyModalOpen,
    closeQuickReply,
    activeReplyTweet,
    replyTemplates,
    updateTweetStatus,
  } = useAppStore();

  const [selectedTemplateId, setSelectedTemplateId] = useState(replyTemplates[0]?.id || '');
  const [replyText, setReplyText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (activeReplyTweet) {
      const match = replyTemplates.find((t) =>
        t.name.toLowerCase().includes(activeReplyTweet.product.toLowerCase())
      );
      const chosen = match || replyTemplates[0];
      setSelectedTemplateId(chosen.id);
      setReplyText(chosen.text);
    }
  }, [activeReplyTweet, replyTemplates]);

  if (!quickReplyModalOpen || !activeReplyTweet) return null;

  const handleTemplateChange = (id: string) => {
    setSelectedTemplateId(id);
    const found = replyTemplates.find((t) => t.id === id);
    if (found) {
      setReplyText(found.text);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(replyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenXReply = () => {
    const encodedText = encodeURIComponent(replyText);
    const isRealNumericId = /^\d{15,}$/.test(activeReplyTweet.id);
    const intentUrl = isRealNumericId
      ? `https://x.com/intent/tweet?in_reply_to=${activeReplyTweet.id}&text=${encodedText}`
      : `https://x.com/intent/tweet?text=${encodedText}`;

    updateTweetStatus(activeReplyTweet.id, 'followed');
    window.open(intentUrl, '_blank', 'noopener,noreferrer');
    closeQuickReply();
  };

  return (
    <div className="modal-overlay" onClick={closeQuickReply}>
      <div
        className="modal-sheet max-w-lg w-full text-[#1B365D]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-[#1B365D]">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-black border-2 border-[#1B365D] text-white flex items-center justify-center font-black text-sm shadow-[2px_2px_0px_#1B365D]">
              𝕏
            </div>
            <div>
              <h3 className="font-fun font-bold text-base sm:text-lg text-[#1B365D]">
                Quick Reply ke @{activeReplyTweet.username}
              </h3>
              <p className="text-[11px] text-slate-500 font-bold lowercase-aesthetic">
                intent tweet resmi tanpa login oauth
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeQuickReply}
            className="w-7 h-7 rounded-full bg-slate-100 border border-[#1B365D] flex items-center justify-center font-bold text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Target Tweet Context */}
        <div className="mt-3.5 p-3 rounded-2xl bg-yellow-50 border-2 border-[#1B365D] text-xs text-[#1B365D] shadow-[2px_2px_0px_#1B365D]">
          <div className="flex items-center justify-between mb-1">
            <span className="font-black">
              {activeReplyTweet.displayName} (@{activeReplyTweet.username})
            </span>
            <span className="text-[10px] text-slate-500 font-bold">
              {new Date(activeReplyTweet.postedAt).toLocaleTimeString('id-ID', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
          <p className="italic text-slate-700 line-clamp-2 font-medium">
            "{activeReplyTweet.text}"
          </p>
        </div>

        {/* Template Selector Pills */}
        <div className="mt-4">
          <label className="block text-xs font-black text-[#1B365D] mb-1.5 lowercase-aesthetic">
            pilih template balasan
          </label>
          <div className="flex flex-wrap gap-1.5">
            {replyTemplates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTemplateChange(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  selectedTemplateId === t.id
                    ? 'bg-[#1B365D] text-white border-2 border-[#1B365D] shadow-[2px_2px_0px_#FAC815]'
                    : 'bg-white text-[#1B365D] border-2 border-[#1B365D] hover:bg-slate-50'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>

        {/* Reply Textarea */}
        <div className="mt-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-black text-[#1B365D] lowercase-aesthetic">
              isi pesan balasan (bisa diedit)
            </label>
            <button
              type="button"
              onClick={handleCopy}
              className="text-[11px] text-slate-600 hover:text-black flex items-center gap-1 font-bold cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Tersalin ✓' : 'Salin Teks'}</span>
            </button>
          </div>
          <textarea
            rows={7}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="neo-input text-xs font-mono font-bold resize-none leading-relaxed"
          />
        </div>

        {/* Actions */}
        <div className="mt-4 pt-3 border-t-2 border-slate-100 space-y-2">
          {/* Main X Intent Button */}
          <button
            type="button"
            onClick={handleOpenXReply}
            className="w-full py-3.5 px-4 rounded-2xl bg-black hover:bg-slate-900 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 border-2 border-[#1B365D] shadow-[4px_4px_0px_#1B365D] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1B365D] transition-all cursor-pointer"
          >
            <span className="font-black text-base">𝕏</span>
            <span>Buka Balasan di X (Intent Tweet)</span>
            <ExternalLink className="w-4 h-4 ml-1" />
          </button>

          <p className="text-[11px] text-center text-slate-400 font-bold lowercase-aesthetic">
            otomatis membuka url intent resmi twitter &amp; menandai lead sebagai 'ditindaklanjuti'
          </p>
        </div>
      </div>
    </div>
  );
}
