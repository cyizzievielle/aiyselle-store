'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { Order } from '@/lib/types';
import { getAppRules, generateWhatsAppAccountDelivery } from '@/lib/app-rules';
import { isSupabaseConfigured, updateSupabaseOrder } from '@/lib/supabase';
import {
  Search,
  KeyRound,
  Send,
  Smartphone,
  X,
  Image as ImageIcon,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Copy,
  Check,
  Globe,
  ExternalLink,
  Edit2,
  Trash2,
  PlusCircle,
  Clock,
  Sparkles,
} from 'lucide-react';

export default function OrdersTab() {
  const {
    orders,
    products,
    updateOrderStatus,
    updateOrderAccount,
    updateOrder,
    deleteOrder,
    addManualOrder,
    setViewMode,
  } = useAppStore();

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal Send Account state
  const [activeModalOrder, setActiveModalOrder] = useState<Order | null>(null);
  const [accountUser, setAccountUser] = useState('');
  const [accountPass, setAccountPass] = useState('');
  const [accountPin, setAccountPin] = useState('');

  // Modal View Receipt state
  const [previewReceiptOrder, setPreviewReceiptOrder] = useState<Order | null>(null);

  // Modal Edit Order state
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [editCustomerName, setEditCustomerName] = useState('');
  const [editCustomerWa, setEditCustomerWa] = useState('');
  const [editCustomerEmail, setEditCustomerEmail] = useState('');
  const [editProduct, setEditProduct] = useState('');
  const [editDuration, setEditDuration] = useState('');
  const [editAmount, setEditAmount] = useState<number>(0);
  const [editStatus, setEditStatus] = useState<Order['status']>('new');
  const [editPaymentMethod, setEditPaymentMethod] = useState('');
  const [editDevice, setEditDevice] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editAccountUser, setEditAccountUser] = useState('');
  const [editAccountPass, setEditAccountPass] = useState('');
  const [editAccountPin, setEditAccountPin] = useState('');
  const [editNotes, setEditNotes] = useState('');

  // Modal Add Manual Order state
  const [isAddOrderOpen, setIsAddOrderOpen] = useState(false);
  const [addCustomerName, setAddCustomerName] = useState('');
  const [addCustomerWa, setAddCustomerWa] = useState('');
  const [addProduct, setAddProduct] = useState(products[0]?.name || 'Netflix');
  const [addDuration, setAddDuration] = useState('1 Bulan');
  const [addAmount, setAddAmount] = useState<number>(30000);
  const [addPaymentMethod, setAddPaymentMethod] = useState('QRIS');
  const [addDevice, setAddDevice] = useState('');
  const [addLocation, setAddLocation] = useState('');
  const [addAccountUser, setAddAccountUser] = useState('');
  const [addAccountPass, setAddAccountPass] = useState('');
  const [addAccountPin, setAddAccountPin] = useState('');

  // Delete confirmation state
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const filteredOrders = orders.filter((o) => {
    const matchStatus = filterStatus === 'all' || o.status === filterStatus;
    const matchSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customerWa.includes(searchQuery);
    return matchStatus && matchSearch;
  });

  // Open Edit Order Modal
  const handleOpenEditOrder = (order: Order) => {
    setEditingOrder(order);
    setEditCustomerName(order.customerName);
    setEditCustomerWa(order.customerWa);
    setEditCustomerEmail(order.customerEmail || '');
    setEditProduct(order.product);
    setEditDuration(order.duration);
    setEditAmount(order.amount);
    setEditStatus(order.status);
    setEditPaymentMethod(order.paymentMethod);
    setEditDevice(order.device || '');
    setEditLocation(order.location || '');
    setEditAccountUser(order.accountUsername || '');
    setEditAccountPass(order.accountPassword || '');
    setEditAccountPin(order.accountProfilePin || '');
    setEditNotes(order.notes || '');
  };

  const handleSaveEditOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;

    const updates: Partial<Order> = {
      customerName: editCustomerName.trim(),
      customerWa: editCustomerWa.trim(),
      customerEmail: editCustomerEmail.trim() || undefined,
      product: editProduct,
      duration: editDuration,
      amount: Number(editAmount),
      status: editStatus,
      paymentMethod: editPaymentMethod,
      device: editDevice.trim() || undefined,
      location: editLocation.trim() || undefined,
      accountUsername: editAccountUser.trim() || undefined,
      accountPassword: editAccountPass.trim() || undefined,
      accountProfilePin: editAccountPin.trim() || undefined,
      notes: editNotes.trim() || undefined,
    };

    updateOrder(editingOrder.id, updates);

    if (isSupabaseConfigured()) {
      updateSupabaseOrder(editingOrder.id, {
        customer_name: updates.customerName,
        customer_wa: updates.customerWa,
        product: updates.product,
        duration: updates.duration,
        amount: updates.amount,
        status: updates.status,
        payment_method: updates.paymentMethod,
        device: updates.device,
        location: updates.location,
        account_username: updates.accountUsername,
        account_password: updates.accountPassword,
        account_profile_pin: updates.accountProfilePin,
      }).catch((err) => console.error('Supabase edit order error:', err));
    }

    setEditingOrder(null);
  };

  // Open Add Manual Order Modal
  const handleOpenAddOrder = () => {
    setAddCustomerName('');
    setAddCustomerWa('');
    setAddProduct(products[0]?.name || 'Netflix');
    setAddDuration('1 Bulan');
    setAddAmount(30000);
    setAddPaymentMethod('QRIS');
    setAddDevice('');
    setAddLocation('');
    setAddAccountUser('');
    setAddAccountPass('');
    setAddAccountPin('');
    setIsAddOrderOpen(true);
  };

  const handleSaveAddOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addCustomerName.trim() || !addCustomerWa.trim()) {
      alert('Nama customer dan WhatsApp wajib diisi.');
      return;
    }

    const orderId = `ORD-${Date.now().toString().slice(-4)}`;
    const newOrder: Order = {
      id: orderId,
      customerId: `USR-${addCustomerWa.trim().replace(/\D/g, '').slice(-4) || '9999'}`,
      customerName: addCustomerName.trim(),
      customerWa: addCustomerWa.trim(),
      customerEmail: `${addCustomerWa.trim().replace(/\D/g, '')}@aiyselle.id`,
      product: addProduct,
      duration: addDuration,
      amount: Number(addAmount),
      status: addAccountUser ? 'done' : 'new',
      createdAt: new Date().toISOString(),
      paymentMethod: addPaymentMethod,
      device: addDevice.trim() || undefined,
      location: addLocation.trim() || undefined,
      accountUsername: addAccountUser.trim() || undefined,
      accountPassword: addAccountPass.trim() || undefined,
      accountProfilePin: addAccountPin.trim() || undefined,
    };

    addManualOrder(newOrder);
    setIsAddOrderOpen(false);
  };

  const handleDeleteOrder = (id: string) => {
    deleteOrder(id);
    setDeleteConfirmId(null);
  };

  const handleOpenAccountModal = (order: Order) => {
    setActiveModalOrder(order);
    setAccountUser(
      order.accountUsername ||
        `${order.product.toLowerCase().replace(/\s+/g, '')}.cust${Math.floor(Math.random() * 89 + 10)}@aiyselle.id`
    );
    const isNetflix = order.product.toLowerCase().includes('netflix');
    const isSemiOrPrivate =
      order.duration.toLowerCase().includes('private') ||
      order.duration.toLowerCase().includes('semi') ||
      order.product.toLowerCase().includes('private') ||
      order.product.toLowerCase().includes('semi');

    let defaultPin = '';
    if (isNetflix) {
      defaultPin = isSemiOrPrivate
        ? 'PIN Bebas (Bebas Pasang Sendiri ✨)'
        : 'Profil 2 • PIN: 4821 (Locked - Dilarang Ubah)';
    }

    setAccountPin(order.accountProfilePin || defaultPin);
  };

  const handleSaveToWeb = () => {
    if (!activeModalOrder) return;
    updateOrderAccount(activeModalOrder.id, accountUser, accountPass, accountPin || undefined);

    if (isSupabaseConfigured()) {
      updateSupabaseOrder(activeModalOrder.id, {
        account_username: accountUser,
        account_password: accountPass,
        account_profile_pin: accountPin || undefined,
        status: 'done',
      }).catch((e) => console.error('Supabase update error:', e));
    }

    setActiveModalOrder(null);
  };

  const handleSendViaWhatsApp = () => {
    if (!activeModalOrder) return;

    // 1. Update in web store
    updateOrderAccount(activeModalOrder.id, accountUser, accountPass, accountPin || undefined);

    if (isSupabaseConfigured()) {
      updateSupabaseOrder(activeModalOrder.id, {
        account_username: accountUser,
        account_password: accountPass,
        account_profile_pin: accountPin || undefined,
        status: 'done',
      }).catch((e) => console.error('Supabase update error:', e));
    }

    // 2. Format WA link
    const cleanWa = activeModalOrder.customerWa.replace(/\D/g, '');
    const waFormatted = cleanWa.startsWith('0')
      ? `62${cleanWa.slice(1)}`
      : cleanWa.startsWith('62')
      ? cleanWa
      : `62${cleanWa}`;

    const waText = encodeURIComponent(
      generateWhatsAppAccountDelivery({
        orderId: activeModalOrder.id,
        customerName: activeModalOrder.customerName,
        customerWa: activeModalOrder.customerWa,
        product: activeModalOrder.product,
        duration: activeModalOrder.duration,
        username: accountUser,
        password: accountPass,
        profilePin: accountPin || undefined,
        device: activeModalOrder.device,
        location: activeModalOrder.location,
        variant: activeModalOrder.duration,
      })
    );

    const waUrl = `https://wa.me/${waFormatted}?text=${waText}`;
    window.open(waUrl, '_blank');
    setActiveModalOrder(null);
  };

  return (
    <div className="space-y-4 text-[#0F172A]">
      {/* Top Filter and Actions Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3.5 sm:p-4 rounded-3xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59]">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'all', label: 'Semua Pesanan' },
            { id: 'new', label: 'Baru (Manual)' },
            { id: 'processing', label: 'Diproses' },
            { id: 'done', label: 'Selesai' },
            { id: 'refunded', label: 'Refund' },
          ].map((tab) => {
            const count =
              tab.id === 'all'
                ? orders.length
                : orders.filter((o) => o.status === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3 py-1.5 rounded-2xl text-xs font-black transition-all cursor-pointer whitespace-nowrap border-2 ${
                  filterStatus === tab.id
                    ? 'bg-[#FF6B95] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B]'
                    : 'bg-slate-50 text-slate-700 border-transparent hover:border-slate-300'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1 opacity-80 text-[10px]">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Search & Add Manual Order */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari order, nama, WA..."
              className="w-full pl-8 pr-3 py-2 rounded-2xl border-2 border-[#1E293B] text-xs font-bold bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
            />
          </div>

          <button
            type="button"
            onClick={handleOpenAddOrder}
            className="neo-btn text-xs py-2 px-3.5 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer shrink-0 transition-transform hover:-translate-y-0.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ Order Manual</span>
          </button>
        </div>
      </div>

      {/* Orders List / Empty State */}
      {orders.length === 0 ? (
        <div className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-dashed border-slate-300 text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-pink-100 border-2 border-[#1E293B] text-3xl flex items-center justify-center mx-auto shadow-[3px_3px_0px_#FF6B95]">
            🛒
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h4 className="font-fun font-bold text-lg text-[#0F172A]">
              Belum Ada Pesanan Aktif
            </h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Pesanan asli dari web checkout customer akan otomatis masuk ke sini secara realtime! Kamu juga bisa menginput pesanan yang masuk lewat chat WhatsApp secara manual.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={handleOpenAddOrder}
              className="neo-btn text-xs py-2.5 px-4 bg-[#FF6B95] hover:bg-[#fb5886] text-white border-[#1E293B] shadow-[3px_3px_0px_#1E293B] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Input Pesanan Manual</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('storefront')}
              className="neo-btn text-xs py-2.5 px-4 bg-white hover:bg-slate-50 border-[#1E293B] text-[#0F172A] shadow-[2px_2px_0px_#1E293B] cursor-pointer"
            >
              Buka Katalog Toko
            </button>
          </div>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white p-8 rounded-3xl border-2 border-slate-200 text-center space-y-2 text-slate-500 font-bold text-xs">
          <p>Tidak ada pesanan yang sesuai filter "{filterStatus}" atau kata kunci "{searchQuery}".</p>
          <button
            type="button"
            onClick={() => {
              setFilterStatus('all');
              setSearchQuery('');
            }}
            className="text-[#FF6B95] underline cursor-pointer"
          >
            Tampilkan Semua Pesanan
          </button>
        </div>
      ) : (
        <>
          {/* ============================================================ */}
          {/* MOBILE CARD VIEW (sm:hidden) */}
          {/* ============================================================ */}
          <div className="grid grid-cols-1 gap-3.5 sm:hidden">
            {filteredOrders.map((o) => (
              <div
                key={o.id}
                className="bg-white p-4 rounded-3xl border-2 border-[#1E293B] shadow-[3px_3px_0px_#4E7C59] space-y-3"
              >
                {/* Header: ID, Date, Status */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-xs text-[#0F172A]">
                      #{o.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">
                      {new Date(o.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <span
                    className={`text-[9.5px] font-black px-2 py-0.5 rounded-full border ${
                      o.status === 'new'
                        ? 'bg-rose-100 text-[#E11D48] border-rose-300'
                        : o.status === 'processing'
                        ? 'bg-amber-100 text-amber-800 border-amber-300'
                        : o.status === 'done'
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                        : 'bg-slate-100 text-slate-600 border-slate-300'
                    }`}
                  >
                    {o.status === 'new'
                      ? 'Baru'
                      : o.status === 'processing'
                      ? 'Diproses'
                      : o.status === 'done'
                      ? 'Selesai'
                      : 'Refund'}
                  </span>
                </div>

                {/* Product & Price */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-fun font-bold text-sm text-[#0F172A]">{o.product}</div>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-pink-100 text-[#BE123C] border border-pink-300 inline-block mt-0.5">
                      {o.duration}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-black text-sm text-[#E11D48] block">
                      Rp {o.amount.toLocaleString('id-ID')}
                    </span>
                    <span className="text-[9.5px] text-slate-500 font-bold bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                      {o.paymentMethod}
                    </span>
                  </div>
                </div>

                {/* Customer Info */}
                <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <div className="font-bold text-[#0F172A]">{o.customerName}</div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 font-mono text-slate-700 font-bold text-[11px]">
                      <Smartphone className="w-3 h-3 text-emerald-600" />
                      <span>{o.customerWa}</span>
                    </div>
                    <a
                      href={`https://wa.me/${o.customerWa.replace(/\D/g, '').startsWith('0') ? '62' + o.customerWa.replace(/\D/g, '').slice(1) : o.customerWa.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-black px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300 inline-flex items-center gap-1"
                    >
                      Chat WA
                    </a>
                  </div>
                  {(o.device || o.location) && (
                    <div className="text-[10px] text-slate-500 font-semibold pt-0.5">
                      {o.device && <span>📱 {o.device}</span>}
                      {o.location && <span className="ml-1.5">📍 {o.location}</span>}
                    </div>
                  )}
                </div>

                {/* Proof & Account Details */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <div>
                    {o.paymentProofUrl ? (
                      <button
                        type="button"
                        onClick={() => setPreviewReceiptOrder(o)}
                        className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10px] font-black flex items-center gap-1 cursor-pointer"
                      >
                        <ImageIcon className="w-3 h-3 text-emerald-600" />
                        <span>📸 Cek Bukti</span>
                      </button>
                    ) : (
                      <span className="text-[10px] text-slate-400 italic">Bukti via WA</span>
                    )}
                  </div>

                  <div className="text-right">
                    {o.accountUsername ? (
                      <span className="text-[10px] font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        🔑 {o.accountUsername.slice(0, 16)}...
                      </span>
                    ) : (
                      <span className="text-[10px] text-rose-500 font-bold italic">
                        Belum kirim akun
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEditOrder(o)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-pink-100 text-[#0F172A] border border-[#1E293B] text-xs cursor-pointer"
                      title="Edit Detail Order"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(o.id)}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 text-xs cursor-pointer"
                      title="Hapus Order"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenAccountModal(o)}
                    className="py-2 px-3 rounded-xl bg-[#4E7C59] hover:bg-[#3D6E4A] text-white text-xs font-black border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center gap-1.5 cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>{o.accountUsername ? 'Edit Akun' : 'Kirim Akun'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ============================================================ */}
          {/* DESKTOP TABLE VIEW (hidden sm:block) */}
          {/* ============================================================ */}
          <div className="hidden sm:block bg-white rounded-3xl border-2 border-[#1E293B] shadow-[4px_4px_0px_#4E7C59] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 font-black uppercase text-[10px] border-b-2 border-slate-100">
                  <tr>
                    <th className="px-4 py-3.5">ID &amp; Tanggal</th>
                    <th className="px-4 py-3.5">Pelanggan &amp; WhatsApp</th>
                    <th className="px-4 py-3.5">Produk &amp; Paket</th>
                    <th className="px-4 py-3.5">Nominal Bayar</th>
                    <th className="px-4 py-3.5">Bukti Bayar</th>
                    <th className="px-4 py-3.5">Akun Terkirim</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredOrders.map((o) => (
                    <tr key={o.id} className="hover:bg-pink-50/40 transition-colors">
                      {/* ID & Date */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="font-mono font-black text-[#0F172A]">#{o.id}</div>
                        <div className="text-[10px] text-slate-400 font-bold">
                          {new Date(o.createdAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>

                      {/* Customer */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="font-bold text-[#0F172A]">{o.customerName}</div>
                        <div className="text-[11px] text-slate-500 font-mono flex items-center gap-1.5 font-bold">
                          <Smartphone className="w-3 h-3 text-emerald-600" />
                          <a
                            href={`https://wa.me/${o.customerWa.replace(/\D/g, '').startsWith('0') ? '62' + o.customerWa.replace(/\D/g, '').slice(1) : o.customerWa.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-700 hover:text-emerald-900 hover:underline flex items-center gap-1"
                            title="Chat langsung di WhatsApp"
                          >
                            <span>{o.customerWa}</span>
                            <span className="text-[9.5px] px-1 py-0.2 bg-emerald-100 text-emerald-800 rounded font-sans">
                              WA
                            </span>
                          </a>
                        </div>
                        {(o.device || o.location) && (
                          <div className="text-[10px] text-slate-500 font-semibold mt-0.5">
                            {o.device && <span>📱 {o.device}</span>}
                            {o.location && <span className="ml-1">📍 {o.location}</span>}
                          </div>
                        )}
                      </td>

                      {/* Product */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="font-bold text-[#0F172A]">{o.product}</span>
                        <span className="ml-1.5 text-[10px] font-black px-2 py-0.5 rounded-md bg-pink-100 text-[#BE123C] border border-pink-300">
                          {o.duration}
                        </span>
                      </td>

                      {/* Nominal */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="font-mono font-black text-[#E11D48]">
                          Rp {o.amount.toLocaleString('id-ID')}
                        </div>
                        <span className="text-[9.5px] text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 font-bold block w-fit mt-0.5">
                          {o.paymentMethod}
                        </span>
                      </td>

                      {/* Bukti Bayar */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {o.paymentProofUrl ? (
                          <button
                            type="button"
                            onClick={() => setPreviewReceiptOrder(o)}
                            className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10px] font-black flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <ImageIcon className="w-3 h-3 text-emerald-600" />
                            <span>📸 Cek Bukti</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 italic font-semibold">
                            Via Chat WA
                          </span>
                        )}
                      </td>

                      {/* Account Info */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {o.accountUsername ? (
                          <div className="text-[10.5px] font-mono bg-slate-50 p-1.5 rounded-xl border border-slate-200 font-bold">
                            <div className="truncate max-w-[130px]">
                              <span className="text-slate-400">U:</span> {o.accountUsername}
                            </div>
                            <div>
                              <span className="text-slate-400">P:</span> {o.accountPassword}
                            </div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic text-[11px] font-bold">
                            Belum dikirim
                          </span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`text-[10px] font-black px-2.5 py-1 rounded-full border ${
                            o.status === 'new'
                              ? 'bg-rose-100 text-[#E11D48] border-rose-300'
                              : o.status === 'processing'
                              ? 'bg-amber-100 text-amber-800 border-amber-300'
                              : o.status === 'done'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-slate-100 text-slate-600 border-slate-300'
                          }`}
                        >
                          {o.status === 'new'
                            ? 'Baru'
                            : o.status === 'processing'
                            ? 'Diproses'
                            : o.status === 'done'
                            ? 'Selesai'
                            : 'Refund'}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3.5 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenAccountModal(o)}
                            className="py-1.5 px-3 rounded-xl bg-[#4E7C59] hover:bg-[#3D6E4A] text-white text-[11px] font-black border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] cursor-pointer inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
                          >
                            <KeyRound className="w-3 h-3" />
                            <span>{o.accountUsername ? 'Akun' : 'Kirim'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenEditOrder(o)}
                            className="p-1.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] border border-[#1E293B] text-[11px] font-black cursor-pointer shadow-[1px_1px_0px_#1E293B]"
                            title="Edit Data Order"
                          >
                            <Edit2 className="w-3.5 h-3.5 text-[#FF6B95]" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(o.id)}
                            className="p-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-rose-300 text-[11px] font-black cursor-pointer"
                            title="Hapus Order"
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
      {/* MODAL EDIT ORDER LENGKAP */}
      {/* ============================================================ */}
      {editingOrder && (
        <div
          className="modal-overlay p-4"
          onClick={() => setEditingOrder(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-lg w-full p-5 sm:p-6 text-[#0F172A] my-auto max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-pink-100 border-2 border-[#1E293B] text-lg flex items-center justify-center font-bold shadow-[2px_2px_0px_#1E293B]">
                  ✏️
                </div>
                <div>
                  <h4 className="font-fun font-bold text-base text-[#0F172A]">
                    Edit Pesanan #{editingOrder.id}
                  </h4>
                  <p className="text-[10.5px] text-slate-500 font-bold">
                    Perbarui status, produk, nominal, atau akun
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingOrder(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEditOrder} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Nama Customer <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editCustomerName}
                    onChange={(e) => setEditCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Nomor WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={editCustomerWa}
                    onChange={(e) => setEditCustomerWa(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Produk
                  </label>
                  <select
                    value={editProduct}
                    onChange={(e) => setEditProduct(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Durasi / Varian
                  </label>
                  <input
                    type="text"
                    value={editDuration}
                    onChange={(e) => setEditDuration(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Nominal (Rp)
                  </label>
                  <input
                    type="number"
                    value={editAmount}
                    onChange={(e) => setEditAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Status Pesanan
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as Order['status'])}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  >
                    <option value="new">Baru (Belum diproses)</option>
                    <option value="processing">Diproses (Bukti dicek)</option>
                    <option value="done">Selesai (Akun terkirim)</option>
                    <option value="refunded">Refund (Dana dikembalikan)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Metode Pembayaran
                  </label>
                  <select
                    value={editPaymentMethod}
                    onChange={(e) => setEditPaymentMethod(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  >
                    <option value="QRIS">QRIS Aiyselle Store</option>
                    <option value="DANA">DANA (081368819354)</option>
                    <option value="GoPay">GoPay</option>
                    <option value="ShopeePay">ShopeePay</option>
                    <option value="OVO">OVO</option>
                    <option value="Transfer BCA">Transfer BCA</option>
                    <option value="Transfer Mandiri">Transfer Mandiri</option>
                    <option value="Transfer BRI">Transfer BRI</option>
                  </select>
                </div>
              </div>

              {/* Account Credentials */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2.5">
                <span className="text-[11px] font-black text-slate-600 uppercase block">
                  Informasi Akun Digital:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                      Username / Email Akun
                    </label>
                    <input
                      type="text"
                      value={editAccountUser}
                      onChange={(e) => setEditAccountUser(e.target.value)}
                      placeholder="email@aiyselle.id"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                      Password Akun
                    </label>
                    <input
                      type="text"
                      value={editAccountPass}
                      onChange={(e) => setEditAccountPass(e.target.value)}
                      placeholder="Password123"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-0.5">
                    Slot Profil &amp; PIN (Opsional)
                  </label>
                  <input
                    type="text"
                    value={editAccountPin}
                    onChange={(e) => setEditAccountPin(e.target.value)}
                    placeholder="Profil 2 • PIN: 4821"
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-black text-[#0F172A] mb-1">
                  Catatan Order / Preferensi Device
                </label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Misal: Sudah kirim bukti via WA..."
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="neo-btn flex-1 py-2.5 px-4 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan Perubahan Order</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEditingOrder(null)}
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
      {/* MODAL INPUT ORDER MANUAL */}
      {/* ============================================================ */}
      {isAddOrderOpen && (
        <div
          className="modal-overlay p-4"
          onClick={() => setIsAddOrderOpen(false)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-lg w-full p-5 sm:p-6 text-[#0F172A] my-auto max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-emerald-100 border-2 border-[#1E293B] text-lg flex items-center justify-center font-bold shadow-[2px_2px_0px_#1E293B]">
                  🛒
                </div>
                <div>
                  <h4 className="font-fun font-bold text-base text-[#0F172A]">
                    Tambah Pesanan Manual
                  </h4>
                  <p className="text-[10.5px] text-slate-500 font-bold">
                    Input pesanan langsung dari WhatsApp / 𝕏
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddOrderOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveAddOrder} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Nama Customer <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama customer"
                    value={addCustomerName}
                    onChange={(e) => setAddCustomerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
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
                    value={addCustomerWa}
                    onChange={(e) => setAddCustomerWa(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Produk
                  </label>
                  <select
                    value={addProduct}
                    onChange={(e) => setAddProduct(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Durasi / Paket
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 1 Bulan (1P1U)"
                    value={addDuration}
                    onChange={(e) => setAddDuration(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Nominal (Rp)
                  </label>
                  <input
                    type="number"
                    value={addAmount}
                    onChange={(e) => setAddAmount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Metode Pembayaran
                  </label>
                  <select
                    value={addPaymentMethod}
                    onChange={(e) => setAddPaymentMethod(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  >
                    <option value="QRIS">QRIS Manual</option>
                    <option value="DANA">DANA (081368819354)</option>
                    <option value="GoPay">GoPay</option>
                    <option value="ShopeePay">ShopeePay</option>
                    <option value="OVO">OVO</option>
                    <option value="Transfer BCA">Transfer BCA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Device / Lokasi (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: iOS / Jakarta"
                    value={addDevice}
                    onChange={(e) => setAddDevice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>
              </div>

              {/* Optional Account Delivery */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2">
                <span className="text-[11px] font-black text-slate-600 uppercase block">
                  Langsung Masukkan Akun (Opsional):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Email/Username akun"
                    value={addAccountUser}
                    onChange={(e) => setAddAccountUser(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold"
                  />
                  <input
                    type="text"
                    placeholder="Password akun"
                    value={addAccountPass}
                    onChange={(e) => setAddAccountPass(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold"
                  />
                </div>
                <input
                  type="text"
                  placeholder="PIN Profil (misal: Profil 1 • PIN 1234)"
                  value={addAccountPin}
                  onChange={(e) => setAddAccountPin(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="neo-btn flex-1 py-2.5 px-4 bg-[#4E7C59] hover:bg-[#3D6E4A] text-white border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer font-bold text-xs"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Simpan Pesanan</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddOrderOpen(false)}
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
      {/* MODAL INPUT AKUN & PENGIRIMAN LEWAT WEB / WA */}
      {/* ============================================================ */}
      {activeModalOrder && (() => {
        const appRules = getAppRules(activeModalOrder.product, activeModalOrder.duration);

        return (
          <div
            className="modal-overlay p-3 sm:p-5"
            onClick={() => setActiveModalOrder(null)}
          >
            <div
              className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-lg w-full text-[#0F172A] p-5 sm:p-6 my-auto max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b-2 border-[#1E293B]">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF6B95] to-[#4E7C59] border-2 border-[#1E293B] text-white flex items-center justify-center font-bold text-lg shadow-[2px_2px_0px_#1E293B]">
                    🔑
                  </div>
                  <div>
                    <h4 className="font-fun font-bold text-base text-[#0F172A]">
                      Kirim Akun &amp; S&amp;K: {activeModalOrder.product}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-bold">
                      Order #{activeModalOrder.id} • {activeModalOrder.customerName} ({activeModalOrder.customerWa})
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalOrder(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center text-[#0F172A] font-bold text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-3.5">
                {/* Username / Email */}
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Email / ID Akun Digital:
                  </label>
                  <input
                    type="text"
                    value={accountUser}
                    onChange={(e) => setAccountUser(e.target.value)}
                    placeholder="Contoh: netflix.premium01@gmail.com"
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-black text-[#0F172A] mb-1">
                    Password Akun:
                  </label>
                  <input
                    type="text"
                    value={accountPass}
                    onChange={(e) => setAccountPass(e.target.value)}
                    placeholder="Contoh: Aiyselle#2026"
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>

                {/* Profil & PIN (Khusus sharing / Netflix) */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-black text-[#0F172A]">
                      Slot Profil &amp; PIN Akun:
                    </label>
                    {activeModalOrder.product.toLowerCase().includes('netflix') && (
                      <span className="text-[10px] font-black px-2 py-0.2 rounded-md bg-pink-100 text-[#BE123C]">
                        {activeModalOrder.duration.toLowerCase().includes('private') ||
                        activeModalOrder.duration.toLowerCase().includes('semi')
                          ? '✨ PIN Bebas (Semi/Private)'
                          : '🔒 PIN Locked (Sharing)'}
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={accountPin}
                    onChange={(e) => setAccountPin(e.target.value)}
                    placeholder="Contoh: Profil 2 • PIN: 4821"
                    className="w-full px-3 py-2 rounded-xl border-2 border-[#1E293B] text-xs font-mono font-bold bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B95]"
                  />
                </div>

                {/* S&K Yang Otomatis Terlampir */}
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-xs space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900 pb-1 border-b border-amber-200">
                    <FileText className="w-3.5 h-3.5 text-amber-700" />
                    <span>S&amp;K Khusus {appRules.appName} (Otomatis disertakan):</span>
                  </div>
                  <ul className="space-y-1 text-[10.5px] text-amber-950">
                    {appRules.rules.slice(0, 3).map((r, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span>•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                    <li className="text-slate-500 italic">+ {appRules.rules.length - 3} aturan lainnya &amp; garansi full replace</li>
                  </ul>
                </div>

                {/* Delivery Options */}
                <div className="pt-2 border-t border-slate-200 space-y-2">
                  <span className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider">
                    Pilih Metode Pengiriman Akun:
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* Tombol 1: Kirim ke Web Customer */}
                    <button
                      type="button"
                      onClick={handleSaveToWeb}
                      className="py-2.5 px-3 rounded-2xl bg-[#FF6B95] hover:bg-[#ff5583] text-white font-black text-xs border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer transition-transform hover:-translate-y-0.5"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Kirim ke Web Customer</span>
                    </button>

                    {/* Tombol 2: Kirim ke WhatsApp Customer */}
                    <button
                      type="button"
                      onClick={handleSendViaWhatsApp}
                      className="py-2.5 px-3 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-black text-xs border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center gap-1.5 cursor-pointer transition-transform hover:-translate-y-0.5"
                    >
                      <Smartphone className="w-3.5 h-3.5 fill-white" />
                      <span>Kirim ke WhatsApp Customer</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ============================================================ */}
      {/* MODAL VIEW BUKTI PEMBAYARAN RECEIPT */}
      {/* ============================================================ */}
      {previewReceiptOrder && (
        <div
          className="modal-overlay p-3 sm:p-5"
          onClick={() => setPreviewReceiptOrder(null)}
        >
          <div
            className="bg-white border-2 border-[#1E293B] rounded-3xl shadow-[8px_8px_0px_#1E293B] max-w-md w-full text-[#0F172A] p-5 my-auto max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div>
                <h4 className="font-fun font-bold text-sm text-[#0F172A]">
                  Bukti Pembayaran #{previewReceiptOrder.id}
                </h4>
                <p className="text-[10px] text-slate-500 font-semibold">
                  {previewReceiptOrder.customerName} • Rp {previewReceiptOrder.amount.toLocaleString('id-ID')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewReceiptOrder(null)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 border border-[#1E293B] flex items-center justify-center font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="rounded-2xl border-2 border-[#1E293B] overflow-hidden bg-slate-100 p-2 flex items-center justify-center max-h-96">
              <img
                src={previewReceiptOrder.paymentProofUrl}
                alt="Bukti Transfer Customer"
                className="max-h-96 w-auto object-contain rounded-xl"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  updateOrderStatus(previewReceiptOrder.id, 'processing');
                  setPreviewReceiptOrder(null);
                }}
                className="flex-1 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs border border-amber-300 cursor-pointer"
              >
                Set Status: Diproses
              </button>

              <button
                type="button"
                onClick={() => {
                  const o = previewReceiptOrder;
                  setPreviewReceiptOrder(null);
                  handleOpenAccountModal(o);
                }}
                className="flex-1 py-2 rounded-xl bg-[#4E7C59] hover:bg-[#3D6E4A] text-white font-bold text-xs border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] cursor-pointer"
              >
                Verifikasi &amp; Kirim Akun
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL KONFIRMASI HAPUS ORDER */}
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
              Hapus Pesanan #{deleteConfirmId}?
            </h4>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Pesanan ini akan dihapus dari daftar. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleDeleteOrder(deleteConfirmId)}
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
