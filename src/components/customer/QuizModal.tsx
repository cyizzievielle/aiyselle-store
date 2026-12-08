'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Sparkles, ArrowRight, Check, X, RefreshCw, Flame, Heart } from 'lucide-react';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const { products, openCheckout } = useAppStore();
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    need: '',
    devices: '',
    budget: '',
  });

  if (!isOpen) return null;

  const handleSelect = (field: 'need' | 'devices' | 'budget', val: string) => {
    setAnswers((prev) => ({ ...prev, [field]: val }));
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      setStep(4); // Result
    }
  };

  const resetQuiz = () => {
    setStep(1);
    setAnswers({ need: '', devices: '', budget: '' });
  };

  // Determine recommendation
  let recommended = products.find((p) => p.id === 'netflix') || products[0];
  let recommendedVariant = 'Sharing';
  let tipText = 'Paket hemat berkualitas, cocok untuk streaming santai sehari-hari!';

  if (answers.need === 'musik') {
    recommended = products.find((p) => p.id === 'spotify') || recommended;
    recommendedVariant = 'Famplan';
    tipText = 'Dengerin 100 juta lagu bebas skip dan download offline dengan harga terjangkau!';
  } else if (answers.need === 'desain') {
    recommended = products.find((p) => p.id === 'canva') || recommended;
    recommendedVariant = 'Sharing (Pro)';
    tipText = 'Bebas pakai jutaan template & elemen premium tanpa watermark mulai dari 1k!';
  } else if (answers.need === 'belajar') {
    recommended = products.find((p) => p.id === 'chatgpt') || recommended;
    recommendedVariant = 'Sharing';
    tipText = 'Akses model GPT-4o pintar buat bantu nugas, coding, dan riset cepat!';
  }

  if (answers.devices === 'all') {
    recommendedVariant = 'Private';
    tipText = 'Kamu butuh banyak device, paket Private adalah pilihan terbaik agar tidak terganggu pengguna lain!';
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-sheet max-w-md w-full text-[#0F172A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b-2 border-[#1E293B]">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-pink-100 border-2 border-[#1E293B] flex items-center justify-center text-xl shadow-[2px_2px_0px_#1E293B]">
              🎀
            </div>
            <div>
              <h4 className="font-fun font-bold text-base sm:text-lg text-[#0F172A]">
                Kuis Rekomendasi Akun
              </h4>
              <p className="text-[11px] text-slate-500 font-semibold">
                Jawab 3 pertanyaan kilat, temukan paket yang pas!
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center font-bold text-xs cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="mt-4 space-y-3">
            <span className="text-xs font-black text-[#FF6B95] tracking-wider uppercase">
              Pertanyaan 1 / 3
            </span>
            <h5 className="font-bold text-sm text-[#0F172A]">
              Kamu paling sering butuh aplikasi buat kebutuhan apa?
            </h5>

            <div className="space-y-2 pt-1">
              {[
                { id: 'nonton', label: '🍿 Nonton film & series (Netflix, Disney+, Viu)' },
                { id: 'musik', label: '🎧 Dengerin musik & podcast (Spotify, Apple Music)' },
                { id: 'desain', label: '🎨 Bikin konten, poster & video (Canva, CapCut)' },
                { id: 'belajar', label: '🤖 Bantu tugas, coding & skripsi (ChatGPT, QuillBot)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect('need', opt.id)}
                  className="w-full text-left p-3.5 rounded-2xl border-2 border-[#1E293B] bg-white hover:bg-pink-50 hover:shadow-[3px_3px_0px_#1E293B] font-bold text-xs transition-all cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="mt-4 space-y-3">
            <span className="text-xs font-black text-[#FF6B95] tracking-wider uppercase">
              Pertanyaan 2 / 3
            </span>
            <h5 className="font-bold text-sm text-[#0F172A]">
              Berapa device yang bakal kamu pakai login?
            </h5>

            <div className="space-y-2 pt-1">
              {[
                { id: '1', label: '📱 Cuma 1 HP aja buat nonton/denger santai' },
                { id: '2', label: '💻 HP + Laptop buat kerja/kuliah' },
                { id: 'all', label: '📺 Banyak device (HP, Smart TV, Tablet sekeluarga)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect('devices', opt.id)}
                  className="w-full text-left p-3.5 rounded-2xl border-2 border-[#1E293B] bg-white hover:bg-pink-50 hover:shadow-[3px_3px_0px_#1E293B] font-bold text-xs transition-all cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="mt-4 space-y-3">
            <span className="text-xs font-black text-[#FF6B95] tracking-wider uppercase">
              Pertanyaan 3 / 3
            </span>
            <h5 className="font-bold text-sm text-[#0F172A]">
              Berapa kisaran budget yang kamu siapkan?
            </h5>

            <div className="space-y-2 pt-1">
              {[
                { id: 'hemat', label: '🪙 Super hemat (di bawah 15rb)' },
                { id: 'sedang', label: '💸 Standar pas di kantong (15rb – 35rb)' },
                { id: 'private', label: '👑 Bebas limit & privat penuh (35rb – 100rb+)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect('budget', opt.id)}
                  className="w-full text-left p-3.5 rounded-2xl border-2 border-[#1E293B] bg-white hover:bg-pink-50 hover:shadow-[3px_3px_0px_#1E293B] font-bold text-xs transition-all cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Result */}
        {step === 4 && (
          <div className="mt-4 space-y-4 text-center">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 border-2 border-[#1E293B] flex items-center justify-center text-3xl mx-auto shadow-[3px_3px_0px_#1E293B]">
              🎉
            </div>

            <div>
              <span className="text-xs font-black text-[#FF6B95] uppercase">
                Hasil Rekomendasi Spesial Buatmu:
              </span>
              <h5 className="font-fun font-bold text-xl text-[#0F172A] mt-1">
                {recommended.name} ({recommendedVariant})
              </h5>
              <p className="text-xs text-slate-600 font-medium max-w-xs mx-auto mt-1 leading-relaxed">
                {tipText}
              </p>
            </div>

            {/* Recommendation Product Card */}
            <div className="p-4 rounded-2xl bg-pink-50/70 border-2 border-[#1E293B] text-left flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-2xl border-2 border-[#1E293B] flex items-center justify-center font-fun font-bold text-white text-lg shadow-[2px_2px_0px_#1E293B]"
                  style={{ backgroundColor: recommended.color || '#FF6B95' }}
                >
                  {recommended.name.charAt(0)}
                </div>
                <div>
                  <h6 className="font-bold text-sm text-[#0F172A]">{recommended.name}</h6>
                  <span className="text-xs font-black text-[#FF6B95]">
                    Mulai Rp {(recommended.startingPrice / 1000).toFixed(0)}rb
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  openCheckout(recommended);
                }}
                className="neo-btn-primary text-xs py-2 px-3.5"
              >
                <span>Pesan Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={resetQuiz}
                className="text-xs text-slate-500 hover:text-slate-800 font-bold underline flex items-center justify-center gap-1 mx-auto cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Ulangi Kuis</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
