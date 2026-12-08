'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Customer } from '@/lib/types';
import {
  Search,
  Smartphone,
  Mail,
  UserPlus,
  Edit2,
  Trash2,
  Sparkles,
  ExternalLink,
  MessageCircle,
  X,
  Check,
  Tag,
  FileText,
  UserCheck,
} from 'lucide-react';

export default function CustomersTab() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form states for Add/Edit
  const [formName, setFormName] = useState('');
  const [formWa, setFormWa] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formNotes, setFormNotes] = useState('');

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.wa.includes(searchQuery) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.notes && c.notes.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleOpenEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setFormName(customer.name);
    setFormWa(customer.wa);
    setFormEmail(customer.email);
    setFormNotes(customer.notes || '');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCustomer) return;

    updateCustomer(editingCustomer.id, {
      name: formName.trim(),
      wa: formWa.trim(),
      email: formEmail.trim(),
      notes: formNotes.trim(),
    });

    setEditingCustomer(null);
  };

  const handleOpenAdd = () => {
    setFormName('');
    setFormWa('');
    setFormEmail('');
    setFormNotes('');
    setIsAddModalOpen(true);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formWa.trim()) {
      alert('Nama dan nomor WhatsApp wajib diisi.');
      return;
    }

    const newCustomer: Customer = {
      id: `USR-${String(customers.length + 1).padStart(3, '0')}`,
      name: formName.trim(),
      wa: formWa.trim(),
      email: formEmail.trim() || `${formWa.trim().replace(/\D/g, '')}@aiyselle.id`,
      joinDate: new Date().toISOString().split('T')[0],
      totalOrders: 0,
      totalSpend: 0,
      activeSubscriptions: [],
      notes: formNotes.trim(),
    };

    addCustomer(newCustomer);
    setIsAddModalOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteCustomer(id);
    setDeleteConfirmId(null);
  };

  return (
    <div className="space-y-4 text-[#0F172A]">
      {/* Header and Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-3xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-fun font-bold text-base text-[#0F172A]">
              Database Pelanggan ({customers.length})
            </h3>
            <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-[#2D6A4F] border border-emerald-300">
              Live Real Data
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
            Kelola data pembeli, histori belanja, dan catatan preferensi akun tiap customer.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          {/* Search Bar */}
          <div className="relative w-full sm:w-60">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, WA, email..."
              className="w-full pl-8 pr-3 py-2 rounded-2xl border-2 border-[#1E293B] text-xs font-bold bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
            />
          </div>

          {/* Add Customer Button */}
          <button
            type="button"
            onClick={handleOpenAdd}
            className="neo-btn text-xs py-2 px-3.5 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition-transform hover:-translate-y-0.5"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>+ Pelanggan Manual</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {customers.length === 0 ? (
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-pink-100 border-2 border-[#1E293B] text-3xl flex items-center justify-center mx-auto shadow-[3px_3px_0px_#FF6B95]">
            🌸
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h4 className="font-fun font-bold text-lg text-[#0F172A]">
              Belum Ada Data Pelanggan
            </h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Data pelanggan asli akan otomatis tercatat setiap ada pembeli yang melakukan order lewat web, atau kamu bisa menambahkan pembeli yang order lewat WhatsApp secara manual.
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenAdd}
            className="neo-btn text-xs py-2.5 px-4 bg-[#FF6B95] hover:bg-[#fb5886] text-white border-[#1E293B] shadow-[3px_3px_0px_#1E293B] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Tambah Pelanggan Pertama</span>
          </button>
        </div>
      ) : filteredCustomers.length === 0 ? (
        <div className="bg-white p-8 rounded-3xl border-2 border-slate-200 text-center space-y-2 text-slate-500 font-bold text-xs">
          <p>Tidak ada pelanggan yang cocok dengan pencarian "{searchQuery}".</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-[#FF6B95] underline cursor-pointer"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Card View (sm:hidden) */}
          <div className="grid grid-cols-1 gap-3 sm:hidden">
            {filteredCustomers.map((c) => (
              <div
                key={c.id}
                className="bg-white p-4 rounded-3xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59] space-y-3"
              >
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100">
                  <div>
                    <div className="font-fun font-bold text-sm text-[#0F172A]">{c.name}</div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold">
                      #{c.id} • Join {c.joinDate}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(c)}
                      className="p-1.5 rounded-xl bg-slate-100 hover:bg-pink-100 text-[#0F172A] border border-[#1E293B] text-xs cursor-pointer"
                      title="Edit Customer"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(c.id)}
                      className="p-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 text-xs cursor-pointer"
                      title="Hapus Customer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Contacts & Notes */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 font-mono font-bold text-slate-700">
                    <Smartphone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{c.wa}</span>
                  </div>
                  {c.email && (
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium truncate">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{c.email}</span>
                    </div>
                  )}
                  {c.notes && (
                    <div className="p-2 rounded-xl bg-amber-50/70 border border-amber-200 text-[10.5px] text-amber-900 font-medium">
                      📝 {c.notes}
                    </div>
                  )}
                </div>

                {/* Orders & Spending Stats */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">Total Belanja</span>
                    <span className="font-mono font-black text-[#E11D48]">
                      Rp {c.totalSpend.toLocaleString('id-ID')}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-bold block">Pesanan</span>
                    <span className="text-xs font-black px-2 py-0.5 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                      {c.totalOrders}x order
                    </span>
                  </div>
                </div>

                {/* Active Subs & WhatsApp Button */}
                <div className="pt-1 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1 min-w-0 flex-1">
                    {c.activeSubscriptions.length > 0 ? (
                      c.activeSubscriptions.map((sub) => (
                        <span
                          key={sub}
                          className="text-[9.5px] font-black px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200 truncate"
                        >
                          {sub}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-slate-400 italic">Belum ada sub aktif</span>
                    )}
                  </div>

                  <a
                    href={`https://wa.me/${c.wa.replace(/\D/g, '').startsWith('0') ? '62' + c.wa.replace(/\D/g, '').slice(1) : c.wa.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-[11px] font-black border border-[#1E293B] shadow-[1.5px_1.5px_0px_#1E293B] inline-flex items-center gap-1 shrink-0"
                  >
                    <Smartphone className="w-3 h-3" />
                    <span>Chat WA</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View (hidden sm:block) */}
          <div className="hidden sm:block bg-white rounded-3xl border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-black uppercase text-[10px] border-b-2 border-slate-100">
                  <tr>
                    <th className="px-4 py-3.5">Pelanggan &amp; ID</th>
                    <th className="px-4 py-3.5">Kontak WhatsApp &amp; Email</th>
                    <th className="px-4 py-3.5">Catatan Khusus</th>
                    <th className="px-4 py-3.5">Total Order</th>
                    <th className="px-4 py-3.5">Total Belanja</th>
                    <th className="px-4 py-3.5">Langganan Aktif</th>
                    <th className="px-4 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-pink-50/40 transition-colors">
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="font-bold text-[#0F172A] text-sm">{c.name}</div>
                        <span className="text-[10.5px] font-mono text-slate-400 font-bold">
                          #{c.id} • Join {c.joinDate}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 font-mono font-bold text-slate-800">
                          <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{c.wa}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                          <Mail className="w-3 h-3 text-slate-400" />
                          <span>{c.email || '-'}</span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 max-w-[180px]">
                        {c.notes ? (
                          <div className="text-[11px] text-amber-900 bg-amber-50 p-1.5 rounded-lg border border-amber-200 line-clamp-2">
                            {c.notes}
                          </div>
                        ) : (
                          <span className="text-slate-300 italic text-[11px]">-</span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="font-black text-slate-800 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200 text-xs">
                          {c.totalOrders}x order
                        </span>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap font-mono font-black text-[#E11D48] text-sm">
                        Rp {c.totalSpend.toLocaleString('id-ID')}
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1 max-w-[160px]">
                          {c.activeSubscriptions.length > 0 ? (
                            c.activeSubscriptions.map((sub) => (
                              <span
                                key={sub}
                                className="text-[10px] font-black px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200"
                              >
                                {sub}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400 italic text-[10.5px]">Tidak ada</span>
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <a
                            href={`https://wa.me/${c.wa.replace(/\D/g, '').startsWith('0') ? '62' + c.wa.replace(/\D/g, '').slice(1) : c.wa.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-1 px-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-[11px] font-black border border-[#1E293B] shadow-[1.5px_1.5px_0px_#1E293B] inline-flex items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5"
                            title="Chat WhatsApp"
                          >
                            <Smartphone className="w-3 h-3" />
                            <span>WA</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => handleOpenEdit(c)}
                            className="py-1 px-2.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] text-[11px] font-black border border-[#1E293B] shadow-[1.5px_1.5px_0px_#1E293B] inline-flex items-center gap-1 cursor-pointer transition-transform hover:-translate-y-0.5"
                            title="Edit Data Pelanggan"
                          >
                            <Edit2 className="w-3 h-3 text-[#FF6B95]" />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(c.id)}
                            className="p-1 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-300 text-[11px] font-black cursor-pointer"
                            title="Hapus Pelanggan"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ============================================================ */}
      {/* MODAL EDIT CUSTOMER */}
      {/* ============================================================ */}
      {editingCustomer && (
        <div
          className="modal-overlay p-4"
          onClick={() => setEditingCustomer(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-md w-full p-5 sm:p-6 text-[#0F172A] my-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-pink-100 border-2 border-[#1E293B] text-lg flex items-center justify-center font-bold shadow-[2px_2px_0px_#1E293B]">
                  ✏️
                </div>
                <div>
                  <h4 className="font-fun font-bold text-base text-[#0F172A]">
                    Edit Data Pelanggan
                  </h4>
                  <p className="text-[10.5px] text-slate-500 font-bold">
                    ID: #{editingCustomer.id}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingCustomer(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Nama Lengkap <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Nomor WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={formWa}
                  onChange={(e) => setFormWa(e.target.value)}
                  placeholder="081234567890"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Email Customer
                </label>
                <input
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="email@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Catatan Khusus (Notes)
                </label>
                <textarea
                  rows={3}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Contoh: Langganan Spotify Fam, Device iPhone 13, prefer jam malam..."
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="neo-btn flex-1 py-2.5 px-4 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan Perubahan</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingCustomer(null)}
                  className="neo-btn py-2.5 px-4 bg-slate-100 hover:bg-slate-200 border-[#1E293B] text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL TAMBAH PELANGGAN BARU */}
      {/* ============================================================ */}
      {isAddModalOpen && (
        <div
          className="modal-overlay p-4"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-md w-full p-5 sm:p-6 text-[#0F172A] my-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-emerald-100 border-2 border-[#1E293B] text-lg flex items-center justify-center font-bold shadow-[2px_2px_0px_#1E293B]">
                  👤
                </div>
                <div>
                  <h4 className="font-fun font-bold text-base text-[#0F172A]">
                    Tambah Pelanggan Baru
                  </h4>
                  <p className="text-[10.5px] text-slate-500 font-bold">
                    Input manual dari chat WhatsApp / 𝕏
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveAdd} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Nama Lengkap / Panggilan <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kak Dinda"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Nomor WhatsApp <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="081234567890"
                  value={formWa}
                  onChange={(e) => setFormWa(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Email (Opsional)
                </label>
                <input
                  type="email"
                  placeholder="dinda@gmail.com"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Catatan / Preferensi
                </label>
                <textarea
                  rows={2}
                  placeholder="Misal: Order dari Twitter @dinda_k..."
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#1E293B] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="neo-btn flex-1 py-2.5 px-4 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Tambah ke Database</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="neo-btn py-2.5 px-4 bg-slate-100 hover:bg-slate-200 border-[#1E293B] text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL KONFIRMASI HAPUS */}
      {/* ============================================================ */}
      {deleteConfirmId && (
        <div
          className="modal-overlay p-4"
          onClick={() => setDeleteConfirmId(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-sm w-full p-5 text-center text-[#0F172A] my-auto space-y-3 animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-rose-100 border-2 border-rose-300 text-rose-600 flex items-center justify-center mx-auto text-xl font-bold">
              ⚠️
            </div>
            <h4 className="font-fun font-bold text-base text-[#0F172A]">
              Hapus Data Pelanggan?
            </h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Data pelanggan ID #{deleteConfirmId} akan dihapus dari database. Riwayat order terkait tidak akan terhapus.
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirmId)}
                className="neo-btn py-2 px-4 bg-rose-600 hover:bg-rose-700 text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] font-bold text-xs cursor-pointer"
              >
                Ya, Hapus
              </button>
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="neo-btn py-2 px-4 bg-slate-100 hover:bg-slate-200 border-[#1E293B] text-slate-700 font-bold text-xs cursor-pointer"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
