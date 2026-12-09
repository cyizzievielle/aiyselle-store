'use client';

import React, { useState } from 'react';
import { X, Check, ShieldCheck, Heart, Sparkles, MessageCircle, FileText, Clock, ExternalLink } from 'lucide-react';
import { APP_SPECIFIC_RULES, AppRulesConfig } from '@/lib/app-rules';

interface InfoNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InfoNoticeModal({ isOpen, onClose }: InfoNoticeModalProps) {
  const [activeTab, setActiveTab] = useState<'cara' | 'apps' | 'snk'>('cara');
  const [selectedAppKey, setSelectedAppKey] = useState<string>('apple_music');

  if (!isOpen) return null;

  const currentAppRules: AppRulesConfig =
    APP_SPECIFIC_RULES[selectedAppKey] || APP_SPECIFIC_RULES.apple_music;

  return (
    <div className="modal-overlay p-3 sm:p-5" onClick={onClose}>
      <div
        className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-xl w-full text-[#0F172A] p-5 sm:p-6 my-auto max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Kawaii Icon Header */}
        <div className="text-center mb-4">
          <div className="w-13 h-13 rounded-3xl bg-pink-100 border-2 border-[#1E293B] flex items-center justify-center text-2xl mx-auto shadow-[3px_3px_0px_#1E293B] animate-float">
            🛍️
          </div>
          <h3 className="font-fun font-bold text-xl sm:text-2xl mt-2 tracking-tight text-[#0F172A]">
            How&apos;s to Shop in Aiyselle Store ⁉️ 🫪
          </h3>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            Biar belanjanya makin nyaman &amp; aman, yuk ikuti panduan dan S&amp;K terpadu di bawah yaa ♡
          </p>
        </div>

        {/* Segmented Tab Buttons (3 Tabs) */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveTab('cara')}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer shrink-0 ${activeTab === 'cara'
              ? 'bg-[#FF6B95] text-white border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B]'
              : 'bg-white text-[#0F172A] border-2 border-[#1E293B] hover:bg-slate-50'
              }`}
          >
            📋 Cara Belanja
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('apps')}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer shrink-0 ${activeTab === 'apps'
              ? 'bg-[#FF6B95] text-white border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B]'
              : 'bg-white text-[#0F172A] border-2 border-[#1E293B] hover:bg-slate-50'
              }`}
          >
            📱 S&amp;K Tiap Aplikasi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('snk')}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-black transition-all cursor-pointer shrink-0 ${activeTab === 'snk'
              ? 'bg-[#FF6B95] text-white border-2 border-[#1E293B] shadow-[2.5px_2.5px_0px_#1E293B]'
              : 'bg-white text-[#0F172A] border-2 border-[#1E293B] hover:bg-slate-50'
              }`}
          >
            🛡️ Ketentuan Garansi
          </button>
        </div>

        {/* Tab 1: Cara Belanja di Aiyselle Store */}
        {activeTab === 'cara' && (
          <div className="space-y-2.5 text-xs sm:text-[13px] bg-slate-50 p-4 rounded-2xl border-2 border-[#1E293B] max-h-80 overflow-y-auto font-medium leading-relaxed">
            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200">
              <span className="text-lg shrink-0">💃🏻</span>
              <p>
                <strong className="text-[#0F172A]">choose ur app + duration :</strong> pilih aplikasi &amp; durasi yang kamu mau, harga langsung kelihatan di web yaa ♡
              </p>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200">
              <span className="text-lg shrink-0">📱</span>
              <p>
                <strong className="text-[#0F172A]">isi data device + lokasi :</strong> wajib diisi buat kebutuhan garansi &amp; bantu menghindari akun ke-logout admin ‼️
              </p>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200">
              <span className="text-lg shrink-0">💸</span>
              <p>
                <strong className="text-[#0F172A]">payment time! :</strong> transfer sesuai total via QRIS Aiyselle Store atau DANA → kirim bukti pembayaran dengan upload di web atau lewat WhatsApp admin 🫧
              </p>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200">
              <span className="text-lg shrink-0">🧸</span>
              <p>
                <strong className="text-[#0F172A]">kindly wait 5–10 mins :</strong> pesanan biasanya diproses dalam 5–10 menit. kalau lewat dari itu belum ada kabar, boleh chat ulang yaa!
              </p>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-rose-50 border-2 border-rose-300">
              <span className="text-lg shrink-0">📸</span>
              <p className="text-[#9F1239]">
                <strong className="text-[#E11D48] uppercase">SYARAT WAJIB KERAS GARANSI (1×24 JAM) :</strong> Setelah data akun diberikan admin, kamu <strong>WAJIB kirim bukti screenshot (SS) berhasil login maksimal 1×24 jam</strong> (tanpa crop). Tidak kirim SS login dalam 1×24 jam = <strong>GARANSI HANGUS!</strong>
              </p>
            </div>

            <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-rose-50 border border-rose-200">
              <span className="text-lg shrink-0">🥺</span>
              <p>
                <strong className="text-[#E11D48]">ada kendala login? :</strong> jangan langsung panik atau claim penipu yaa 😭 beberapa kendala memang bisa terjadi. chat Aiyselle Store baik-baik &amp; ikuti SNK supaya bisa dibantu / claim garansi ♡
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: S&K Tiap Aplikasi (Format Terpadu & Interaktif) */}
        {activeTab === 'apps' && (
          <div className="space-y-3">
            {/* Clean App Selector Dropdown */}
            <div className="space-y-1.5">
              <label
                htmlFor="snk-app-select"
                className="block text-[11px] font-bold text-slate-600 dark:text-slate-300"
              >
                Pilih Aplikasi untuk melihat S&amp;K:
              </label>
              <select
                id="snk-app-select"
                value={selectedAppKey}
                onChange={(e) => setSelectedAppKey(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white outline-none focus:border-[#FF6B95] focus:ring-2 focus:ring-pink-100 cursor-pointer shadow-xs"
              >
                {[
                  { key: 'apple_music', label: 'Apple Music' },
                  { key: 'capcut', label: 'CapCut Pro' },
                  { key: 'viu', label: 'Viu Premium' },
                  { key: 'youtube_indplan', label: 'YouTube Indplan' },
                  { key: 'youtube_famplan', label: 'YouTube Famplan' },
                  { key: 'vidio', label: 'Vidio Premier' },
                  { key: 'visionplus', label: 'Vision+' },
                  { key: 'picsart', label: 'Picsart Gold' },
                  { key: 'alightmotion', label: 'Alight Motion' },
                  { key: 'iqiyi', label: 'iQIYI' },
                  { key: 'wetv', label: 'WeTV' },
                  { key: 'netflix', label: 'Netflix' },
                  { key: 'spotify', label: 'Spotify' },
                  { key: 'canva', label: 'Canva Pro' },
                  { key: 'chatgpt', label: 'ChatGPT Plus' },
                  { key: 'gemini_plus', label: 'Gemini AI Plus' },
                  { key: 'gemini_pro', label: 'Gemini AI Pro' },
                ].map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Standardized App Rules Card */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border-2 border-[#1E293B] shadow-[3px_3px_0px_#1E293B] space-y-3 max-h-80 overflow-y-auto text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-amber-200">
                <div>
                  <h4 className="font-fun font-bold text-sm text-[#0F172A]">
                    {currentAppRules.appName}
                  </h4>
                  <p className="text-[10px] text-amber-800 font-semibold">
                    {currentAppRules.category} • {currentAppRules.deviceLimit}
                  </p>
                </div>
                <span className="text-[9.5px] font-black px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-400">
                  {currentAppRules.badge}
                </span>
              </div>

              {currentAppRules.durationStandard && (
                <div className="p-2 rounded-xl bg-white border border-amber-200 text-[10.5px] font-bold text-[#0F172A] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>⏳ <strong>Standar Durasi:</strong> {currentAppRules.durationStandard}</span>
                </div>
              )}

              {/* Rules List */}
              <div className="space-y-1">
                <span className="text-[10px] font-black text-amber-900 uppercase tracking-wider block">
                  Ketentuan Utama:
                </span>
                {currentAppRules.rules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-800 leading-snug">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>

              {/* Restrictions */}
              {currentAppRules.restrictions.length > 0 && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 space-y-0.5 text-[10.5px] text-rose-950">
                  <span className="font-black text-rose-800 block">⛔ Larangan Keras:</span>
                  {currentAppRules.restrictions.map((res, idx) => (
                    <p key={idx}>• {res}</p>
                  ))}
                </div>
              )}

              {/* Solutions */}
              {currentAppRules.solutions && (
                <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200 space-y-1 text-[10.5px] text-sky-950">
                  <span className="font-black text-sky-900 block">💡 {currentAppRules.solutions.issue}</span>
                  {currentAppRules.solutions.steps.map((st, i) => (
                    <p key={i}>• {st}</p>
                  ))}
                  {currentAppRules.solutions.link && (
                    <a
                      href={currentAppRules.solutions.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 underline font-bold block pt-0.5"
                    >
                      🔗 Buka Tautan Resmi
                    </a>
                  )}
                </div>
              )}

              {/* Tutorial */}
              {currentAppRules.tutorial && (
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-[10.5px] text-slate-800">
                  <span className="font-black text-slate-900 block">📖 {currentAppRules.tutorial.title}</span>
                  {currentAppRules.tutorial.steps?.map((s, i) => <p key={i}>• {s}</p>)}
                  {currentAppRules.tutorial.android && (
                    <div className="pt-0.5">
                      <strong className="block text-slate-900">Android:</strong>
                      {currentAppRules.tutorial.android.map((a, i) => <p key={i}>{a}</p>)}
                    </div>
                  )}
                  {currentAppRules.tutorial.ios && (
                    <div className="pt-0.5">
                      <strong className="block text-slate-900">iOS:</strong>
                      {currentAppRules.tutorial.ios.map((io, i) => <p key={i}>{io}</p>)}
                    </div>
                  )}
                </div>
              )}

              {/* Warranty & Penalty */}
              <div className="p-2.5 rounded-xl bg-white border border-amber-300 text-[10.5px] text-amber-950 space-y-0.5">
                <p>🛡️ <strong>Garansi:</strong> {currentAppRules.warranty.coverage}</p>
                {currentAppRules.warranty.claimRequirement && (
                  <p>📸 <strong>Syarat Klaim:</strong> {currentAppRules.warranty.claimRequirement}</p>
                )}
                {currentAppRules.penalty && (
                  <p className="text-rose-700 font-bold pt-0.5">
                    ⚠️ <strong>Sanksi:</strong> {currentAppRules.penalty}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: S&K & Ketentuan Garansi Umum */}
        {activeTab === 'snk' && (
          <div className="space-y-3 text-xs sm:text-[13px] bg-rose-50/70 p-4 rounded-2xl border-2 border-[#1E293B] max-h-80 overflow-y-auto font-medium leading-relaxed">
            <div className="flex items-start gap-2.5">
              <span className="font-black text-amber-700 bg-amber-100 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#1E293B]">📢</span>
              <p>
                <strong>Info Produk (Blackmarket / BM) :</strong> Seluruh akun premium yang tersedia di Aiyselle Store merupakan produk <strong>Blackmarket (BM / Non-Resmi)</strong> dengan harga jauh lebih hemat, namun tetap mendapatkan perlindungan <strong>Garansi Replace</strong> sesuai S&amp;K aplikasi.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="font-black text-emerald-600 bg-emerald-100 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#1E293B]">✓</span>
              <p>
                <strong>Garansi Replace 100% 🛡️ :</strong> Jika akun mengalami kendala teknis atau logout di tengah masa aktif, tim admin siap mengganti akun baru (estimasi penanganan fixing 1–3 hari kerja).
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="font-black text-rose-600 bg-rose-100 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#1E293B]">⏱️</span>
              <p>
                <strong>Batas Klaim Maksimal 3 Hari ⏳ :</strong> Batas waktu pengajuan klaim garansi maupun refund adalah <strong>maksimal 3 hari</strong> sejak pesanan diterima atau kendala pertama kali terjadi.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="font-black text-amber-600 bg-amber-100 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#1E293B]">💸</span>
              <p>
                <strong>Aturan Ketat Refund (Wajib Replace Dulu) ⚠️ :</strong> Setiap kendala <strong>WAJIB didahulukan dengan Garansi Replace (Ganti Akun Baru)</strong>. Pengajuan refund dana <strong>HANYA dibuka</strong> jika replace sudah dicoba dan tetap gagal, stok pengganti dari seller habis total, atau seller tidak dapat memperbaiki akun dalam 1–3 hari kerja (wajib lampirkan screenshot bukti).
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="font-black text-rose-600 bg-rose-100 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#1E293B]">✕</span>
              <p>
                <strong>Tidak Masuk Garansi ❌ :</strong> Kendala <strong>screen limit / over screen berulang</strong> pada paket sharing dan <strong>akun terkena banned / suspend dari pihak platform</strong> <strong>TIDAK masuk garansi</strong>. Untuk screen limit, silakan tunggu 5–10 menit, bergantian, atau download konten untuk ditonton offline.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="font-black text-purple-600 bg-purple-100 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#1E293B]">🔒</span>
              <p>
                <strong>Aturan Akun Sharing :</strong> Dilarang mengubah email, password, profil, atau pengaturan paket langganan agar akun tetap awet bagi semua pengguna.
              </p>
            </div>

            <div className="flex items-start gap-2.5">
              <span className="font-black text-sky-600 bg-sky-100 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-[#1E293B]">💬</span>
              <p>
                <strong>Layanan Bantuan &amp; Kontak Resmi ✨ :</strong> Hubungi WhatsApp Admin di <strong>0851-7531-2601</strong>, 𝕏: <strong>@aiyselle</strong>, atau pantau ratusan bukti transaksi nyata di <strong>t.me/aiyselleproofs</strong> ♡
              </p>
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-[#FF6B95] hover:bg-rose-600 text-white font-black text-sm border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1E293B] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Siap, Saya Paham</span>
            <Check className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
}
