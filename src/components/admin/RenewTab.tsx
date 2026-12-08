'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import {
  CalendarClock,
  Send,
  CheckCircle2,
  Smartphone,
} from 'lucide-react';

export default function RenewTab() {
  const { renewals, sendRenewalReminder } = useAppStore();
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleSendReminder = (id: string, name: string, product: string) => {
    sendRenewalReminder(id);
    setSuccessToast(`Pengingat perpanjangan ${product} terkirim ke WhatsApp ${name}!`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  return (
    <div className="space-y-4 text-[#1B365D]">
      {/* Toast */}
      {successToast && (
        <div className="p-3 rounded-2xl bg-emerald-100 border-2 border-[#1B365D] text-emerald-900 text-xs font-black flex items-center gap-2 shadow-[2px_2px_0px_#1B365D]">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-fun font-bold text-base text-[#1B365D]">
            Reminder Perpanjangan (H-3 &amp; H-1)
          </h3>
          <p className="text-[11px] text-slate-500 font-bold lowercase-aesthetic">
            ingatkan customer sebelum masa aktif akun digital berakhir
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black px-3 py-1 rounded-full bg-amber-100 text-amber-900 border-2 border-[#1B365D] shadow-[2px_2px_0px_#1B365D]">
            {renewals.filter((r) => r.daysLeft <= 1).length} Expired Besok
          </span>
        </div>
      </div>

      {/* Renewals Table */}
      <div className="neo-card-flat overflow-hidden bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-yellow-50 text-[#1B365D] font-black uppercase text-[10px] border-b-2 border-[#1B365D]">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Produk Langganan</th>
                <th className="px-4 py-3">Tgl Berakhir</th>
                <th className="px-4 py-3">Sisa Hari</th>
                <th className="px-4 py-3">Biaya Perpanjang</th>
                <th className="px-4 py-3 text-right">Aksi WhatsApp</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-100 font-medium">
              {renewals.map((r) => {
                const isUrgent = r.daysLeft <= 1;
                return (
                  <tr key={r.id} className="hover:bg-yellow-50/50 transition-colors">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="font-bold text-[#1B365D]">{r.customerName}</div>
                      <div className="text-[11px] text-slate-500 font-mono font-bold flex items-center gap-1">
                        <Smartphone className="w-3 h-3 text-emerald-600" />
                        <span>{r.customerWa}</span>
                      </div>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-bold text-[#1B365D]">{r.product}</span>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap font-mono text-slate-600 font-bold">
                      {r.expiredAt}
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`text-[10px] font-black px-2.5 py-1 rounded-full border border-[#1B365D] ${
                          isUrgent
                            ? 'bg-rose-100 text-[#E11D48] animate-pulse'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {r.daysLeft === 1 ? 'H-1 (Besok)' : `H-${r.daysLeft}`}
                      </span>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap font-mono font-black text-[#E11D48]">
                      Rp {r.amount.toLocaleString('id-ID')}
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap text-right">
                      {r.notified ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-[#1B365D]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Sudah Diingatkan</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleSendReminder(r.id, r.customerName, r.product)}
                          className="neo-btn-primary py-1 px-3 text-[11px] cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          <span>Kirim Reminder WA</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
