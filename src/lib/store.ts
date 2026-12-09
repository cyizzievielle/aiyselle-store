'use client';

import { create } from 'zustand';
import {
  Product,
  CartItem,
  Order,
  Customer,
  Warranty,
  Renew,
  Voucher,
  Transaction,
  Tweet,
  XSettings,
  ReplyTemplate,
  Testimonial,
  AppStoreState,
  ViewMode,
  AdminTab,
} from './types';
import {
  PRODUCTS,
  MOCK_ORDERS,
  MOCK_CUSTOMERS,
  MOCK_WARRANTIES,
  MOCK_RENEWALS,
  MOCK_VOUCHERS,
  MOCK_TRANSACTIONS,
  MOCK_TWEETS,
  DEFAULT_X_SETTINGS,
  REPLY_TEMPLATES,
} from './mock-data';
import { getAppRules } from './app-rules';
import { getProductPath } from './product-url';

const getInitialCustomerSession = () => {
  if (typeof window === 'undefined')
    return {
      isLoggedIn: false,
      customerUsername: '',
      customerPhone: '',
      customerName: '',
      customerAvatar: '🌸',
      customerBanner: 'strawberry-matcha',
      customerWaVerified: false,
    };
  try {
    const raw = localStorage.getItem('aiyselle_customer');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.phone) {
        return {
          isLoggedIn: true,
          customerUsername: parsed.username || '',
          customerPhone: parsed.phone,
          customerName: parsed.name || 'Sobat Aiyselle',
          customerAvatar: parsed.avatar || '🌸',
          customerBanner: parsed.banner || 'strawberry-matcha',
          customerWaVerified: Boolean(parsed.waVerified),
        };
      }
    }
  } catch (e) {
    console.error('Error reading saved customer session', e);
  }
  return {
    isLoggedIn: false,
    customerUsername: '',
    customerPhone: '',
    customerName: '',
    customerAvatar: '🌸',
    customerBanner: 'strawberry-matcha',
    customerWaVerified: false,
  };
};

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'REV-001',
    orderId: 'ORD-1001',
    customerName: 'k**i',
    product: 'Netflix 1P1U',
    rating: 5,
    comment: 'awalnya sempet bingung pas mau login di hp, terus dibantuin min-aiy step by step sampe bisa nonton. sejauh ini aman bgt ga pernah ke-logout, bakal perpanjang disini terus sih',
    createdAt: '2026-10-25T10:00:00.000Z',
  },
  {
    id: 'REV-002',
    orderId: 'ORD-1002',
    customerName: '@v**a',
    product: 'Spotify Famplan',
    rating: 5,
    comment: 'udah bulan ke-3 langganan spotify famplan disini dan aman2 aja playlist ga ilang sama sekali, harganya jg ramah kantong bgt makasii min',
    createdAt: '2026-10-26T14:20:00.000Z',
  },
  {
    id: 'REV-003',
    orderId: 'ORD-1003',
    customerName: 'n**y',
    product: 'Canva Pro EDU',
    rating: 5,
    comment: 'aman ya min udh ke-invite, tyy',
    createdAt: '2026-10-27T09:15:00.000Z',
  },
  {
    id: 'REV-004',
    orderId: 'ORD-1004',
    customerName: '@r**o',
    product: 'ChatGPT Plus',
    rating: 5,
    comment: 'kmrn sempet kena kendala di akun pertama, trs aku kirim ss ke wa langsung diproses replace akun baru hari itu jg ga pake drama sama sekali',
    createdAt: '2026-10-28T16:40:00.000Z',
  },
  {
    id: 'REV-005',
    orderId: 'ORD-1005',
    customerName: 's**a',
    product: 'Discord Nitro Vilog',
    rating: 5,
    comment: 'ty min udh masuk nitro nya, gercep 4 menitan',
    createdAt: '2026-11-02T11:20:00.000Z',
  },
  {
    id: 'REV-006',
    orderId: 'ORD-1006',
    customerName: '@g**n',
    product: 'Server Boost 14x',
    rating: 5,
    comment: 'server komunitas aku lgsg naik ke level 3 cuma kirim link invite aja tanpa ribet login, udah jalan beberapa minggu msh aman anti revoke',
    createdAt: '2026-11-05T19:05:00.000Z',
  },
  {
    id: 'REV-007',
    orderId: 'ORD-1007',
    customerName: 't**a',
    product: 'CapCut Pro',
    rating: 5,
    comment: 'work min, makasiii ♡',
    createdAt: '2026-11-08T15:30:00.000Z',
  },
  {
    id: 'REV-008',
    orderId: 'ORD-1008',
    customerName: 'a**f',
    product: 'Gemini AI Pro',
    rating: 5,
    comment: 'invite join fam nya cepet bgt ga nyampe 5 menit udh acc, penyimpanan google one 2TB sama gemini pro nya kebuka semua buat bantu skripsian. makasi bgt min!',
    createdAt: '2026-11-12T08:50:00.000Z',
  },
  {
    id: 'REV-009',
    orderId: 'ORD-1009',
    customerName: '@c**a',
    product: 'YouTube Indplan',
    rating: 5,
    comment: 'udh aman kak, makasi bgt ya',
    createdAt: '2026-11-16T20:10:00.000Z',
  },
  {
    id: 'REV-010',
    orderId: 'ORD-1010',
    customerName: 'd**a',
    product: 'Discord Shop Deco',
    rating: 5,
    comment: 'lumayan bgt beli avatar frame sama profile effect disini jatuhnya jauh lebih murah dr harga ori discord, prosesnya jg cepet',
    createdAt: '2026-11-20T13:45:00.000Z',
  },
  {
    id: 'REV-011',
    orderId: 'ORD-1011',
    customerName: '@m**a',
    product: 'Viu Anti-Limit',
    rating: 5,
    comment: 'done min, tyy',
    createdAt: '2026-11-24T21:15:00.000Z',
  },
  {
    id: 'REV-012',
    orderId: 'ORD-1012',
    customerName: 'z**i',
    product: 'Disney+ Sharing',
    rating: 5,
    comment: 'order malem2 tetep fastresp bgt adminnya, login di tv dibantuin otp sampe beres. rekomen buat yg cari akun murah tapi tetep aman',
    createdAt: '2026-11-29T22:00:00.000Z',
  },
];

const getInitialCart = (): CartItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem('aiyselle_cart');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
};

const saveCartStorage = (cart: CartItem[]) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('aiyselle_cart', JSON.stringify(cart));
  } catch {
    // ignore
  }
};

const getInitialTestimonials = (): Testimonial[] => {
  if (typeof window === 'undefined') return DEFAULT_TESTIMONIALS;
  try {
    const raw = localStorage.getItem('aiyselle_testimonials');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const defaultIds = new Set(DEFAULT_TESTIMONIALS.map((d) => d.id));
        const userSubmitted = parsed.filter((t: Testimonial) => !defaultIds.has(t.id));
        return [...userSubmitted, ...DEFAULT_TESTIMONIALS];
      }
    }
  } catch (e) {
    console.error('Error reading testimonials', e);
  }
  return DEFAULT_TESTIMONIALS;
};

const getInitialCustomers = (): Customer[] => {
  if (typeof window === 'undefined') return MOCK_CUSTOMERS;
  try {
    const raw = localStorage.getItem('aiyselle_customers');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.error('Error reading customers', e);
  }
  return MOCK_CUSTOMERS;
};

const initCustomer = getInitialCustomerSession();

export const useAppStore = create<AppStoreState>((set, get) => ({
  viewMode: 'storefront',
  adminTab: 'overview',

  // Customer Auth & Profile
  isLoggedIn: initCustomer.isLoggedIn,
  customerUsername: initCustomer.customerUsername || '',
  customerPhone: initCustomer.customerPhone,
  customerName: initCustomer.customerName || 'Customer',
  customerAvatar: initCustomer.customerAvatar || '🌸',
  customerBanner: initCustomer.customerBanner || 'strawberry-matcha',
  customerWaVerified: initCustomer.customerWaVerified || false,
  customerVerificationCode: '',
  profileModalOpen: false,
  otpModalOpen: false,
  tempPhone: '',

  // Storefront, Warranty & History
  warrantyPreselectedOrderId: null,
  selectedProduct: null,
  selectedVariant: '',
  selectedDuration: '1 Bulan',
  appliedVoucher: null,
  checkoutModalOpen: false,
  detailProduct: null,
  invoiceModalOpen: false,
  currentInvoiceOrder: null,

  // Quick Reply
  quickReplyModalOpen: false,
  activeReplyTweet: null,

  // Data
  products: PRODUCTS,
  orders: MOCK_ORDERS,
  customers: getInitialCustomers(),
  warranties: MOCK_WARRANTIES,
  testimonials: getInitialTestimonials(),
  renewals: MOCK_RENEWALS,
  vouchers: MOCK_VOUCHERS,
  transactions: MOCK_TRANSACTIONS,
  tweets: MOCK_TWEETS,
  xSettings: {
    ...DEFAULT_X_SETTINGS,
    apiKey: typeof window !== 'undefined' ? localStorage.getItem('aiyselle_x_bearer_token') || DEFAULT_X_SETTINGS.apiKey : DEFAULT_X_SETTINGS.apiKey,
  },
  replyTemplates: REPLY_TEMPLATES,
  isScraping: false,
  lastScrapedAt: 'Baru saja',

  // Admin Auth (Server-verified HttpOnly cookie session)
  isAdminAuthenticated: false,
  adminPasswordModalOpen: false,

  openAdminAuthModal: () => set({ adminPasswordModalOpen: true }),
  closeAdminAuthModal: () => set({ adminPasswordModalOpen: false }),
  checkAdminSession: async () => {
    try {
      const res = await fetch('/api/admin-auth', { method: 'GET' });
      const data = await res.json();
      if (data.authenticated) {
        set({ isAdminAuthenticated: true });
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },
  loginAdmin: async (password: string) => {
    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'login', password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        set({
          isAdminAuthenticated: true,
          adminPasswordModalOpen: false,
          viewMode: 'admin',
        });
        return { success: true };
      }
      return { success: false, message: data.message || 'Password salah! Silakan periksa kembali.' };
    } catch (err: any) {
      return { success: false, message: `Gagal menghubungi server: ${err?.message || 'Network error'}` };
    }
  },
  logoutAdmin: () => {
    fetch('/api/admin-auth', { method: 'DELETE' }).catch(() => {});
    set({
      isAdminAuthenticated: false,
      viewMode: 'storefront',
    });
  },
  changeAdminPassword: async (newPass: string) => {
    try {
      const res = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'change_password', newPassword: newPass }),
      });
      const data = await res.json();
      return { success: Boolean(res.ok && data.success), message: data.message };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Gagal mengubah password.' };
    }
  },

  // View Navigation
  setViewMode: (mode: ViewMode) => {
    if (mode === 'admin' && !get().isAdminAuthenticated) {
      set({ adminPasswordModalOpen: true });
      return;
    }
    if (mode !== 'storefront') {
      if (typeof window !== 'undefined' && window.location.pathname !== '/') {
        window.history.pushState(null, '', '/');
      }
      set({ viewMode: mode, detailProduct: null });
      return;
    }
    set({ viewMode: mode });
  },
  setAdminTab: (tab: AdminTab) => set({ adminTab: tab }),

  // Customer Auth & Profile Actions
  openOtpModal: (phone?: string) => set({ otpModalOpen: true, tempPhone: phone || '' }),
  closeOtpModal: () => set({ otpModalOpen: false, tempPhone: '' }),
  openProfileModal: () => set({ profileModalOpen: true }),
  closeProfileModal: () => set({ profileModalOpen: false }),

  updateCustomerProfile: (data: {
    name?: string;
    phone?: string;
    avatar?: string;
    banner?: string;
    waVerified?: boolean;
  }) => {
    set((state) => {
      let cleanPhone = data.phone !== undefined ? data.phone.replace(/\D/g, '') : state.customerPhone;
      if (cleanPhone.startsWith('62')) cleanPhone = '0' + cleanPhone.substring(2);
      if (!cleanPhone.startsWith('0') && cleanPhone.length > 0) cleanPhone = '0' + cleanPhone;

      const nextName = data.name !== undefined ? data.name.trim() : state.customerName;
      const nextAvatar = data.avatar !== undefined ? data.avatar : state.customerAvatar;
      const nextBanner = data.banner !== undefined ? data.banner : state.customerBanner;
      const nextVerified = data.waVerified !== undefined ? data.waVerified : state.customerWaVerified;

      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem(
            'aiyselle_customer',
            JSON.stringify({
              username: state.customerUsername || '',
              phone: cleanPhone,
              name: nextName,
              avatar: nextAvatar,
              banner: nextBanner,
              waVerified: nextVerified,
            })
          );
        } catch (e) {
          console.error(e);
        }
      }

      // Also update matched customer in customers list if present
      const updatedCustomers = state.customers.map((c) => {
        if (
          c.wa.replace(/\D/g, '') === cleanPhone ||
          (cleanPhone.length >= 8 && c.wa.replace(/\D/g, '').endsWith(cleanPhone.slice(-8)))
        ) {
          return {
            ...c,
            name: nextName || c.name,
            avatar: nextAvatar,
            waVerified: nextVerified,
          };
        }
        return c;
      });

      return {
        customerPhone: cleanPhone,
        customerName: nextName,
        customerAvatar: nextAvatar,
        customerBanner: nextBanner,
        customerWaVerified: nextVerified,
        customers: updatedCustomers,
      };
    });
  },

  sendWaVerificationCode: async (phone: string, name?: string) => {
    let clean = phone.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = '0' + clean.substring(2);
    if (!clean.startsWith('0') && clean.length > 0) clean = '0' + clean;

    const customerName = name || get().customerName || 'Sobat Aiyselle';

    try {
      const res = await fetch('/api/send-wa-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send', phone: clean, name: customerName }),
      });
      const data = await res.json();
      return data;
    } catch (err: any) {
      return { success: false, message: `Gagal mengirim OTP dari Bot: ${err.message}` };
    }
  },

  verifyWaCode: async (phone: string, inputCode: string) => {
    let clean = phone.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = '0' + clean.substring(2);
    if (!clean.startsWith('0') && clean.length > 0) clean = '0' + clean;

    try {
      const res = await fetch('/api/send-wa-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify', phone: clean, code: inputCode.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        get().updateCustomerProfile({ waVerified: true });
        return {
          success: true,
          message: data.message,
          otpProofToken: data.otpProofToken,
        };
      }
      return { success: false, message: data.message || 'Kode verifikasi salah atau sudah kedaluwarsa.' };
    } catch (err: any) {
      return { success: false, message: `Gagal memverifikasi kode: ${err.message}` };
    }
  },

  loginCustomer: (
    phone: string,
    name?: string,
    avatar?: string,
    extra?: { username?: string; waVerified?: boolean; banner?: string }
  ) => {
    let clean = phone.replace(/\D/g, '');
    if (clean.startsWith('62')) clean = '0' + clean.substring(2);
    if (!clean.startsWith('0') && clean.length > 0) clean = '0' + clean;

    const { customers, orders } = get();
    const existingCust = customers.find(
      (c) => c.wa.replace(/\D/g, '') === clean || (clean.length >= 8 && c.wa.replace(/\D/g, '').endsWith(clean.slice(-8)))
    );
    const matchedOrder = orders.find(
      (o) => o.customerWa.replace(/\D/g, '') === clean || (clean.length >= 8 && o.customerWa.replace(/\D/g, '').endsWith(clean.slice(-8)))
    );

    const finalName = (name && name.trim()) || existingCust?.name || matchedOrder?.customerName || 'Sobat Aiyselle';
    const finalAvatar = avatar || existingCust?.avatar || '🌸';
    const finalBanner = extra?.banner || get().customerBanner || 'strawberry-matcha';
    const isVerified = extra?.waVerified ?? existingCust?.waVerified ?? false;
    const finalUsername = extra?.username ?? get().customerUsername ?? '';

    const updatedCustomers = existingCust
      ? customers.map((c) =>
        c.id === existingCust.id
          ? {
            ...c,
            name: finalName,
            avatar: finalAvatar,
            waVerified: isVerified || c.waVerified,
            notes: finalUsername ? `@${finalUsername}` : c.notes,
          }
          : c
      )
      : [
        {
          id: `CUST-${Date.now().toString().slice(-5)}`,
          name: finalName,
          wa: clean,
          email: '',
          joinDate: new Date().toISOString().split('T')[0],
          totalOrders: 0,
          totalSpend: 0,
          activeSubscriptions: [],
          avatar: finalAvatar,
          waVerified: isVerified,
          notes: finalUsername ? `@${finalUsername}` : 'Pelanggan Terdaftar',
        },
        ...customers,
      ];

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(
          'aiyselle_customer',
          JSON.stringify({
            username: finalUsername,
            phone: clean,
            name: finalName,
            avatar: finalAvatar,
            banner: finalBanner,
            waVerified: isVerified,
          })
        );
        localStorage.setItem('aiyselle_customers', JSON.stringify(updatedCustomers));
      } catch (e) {
        console.error(e);
      }
    }

    set({
      isLoggedIn: true,
      customerUsername: finalUsername,
      customerPhone: clean,
      customerName: finalName,
      customerAvatar: finalAvatar,
      customerBanner: finalBanner,
      customerWaVerified: isVerified,
      customers: updatedCustomers,
      otpModalOpen: false,
      tempPhone: '',
    });
  },

  verifyOtp: (code: string) => {
    const phone = get().tempPhone || '081234567890';
    get().loginCustomer(phone);
    return true;
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('aiyselle_customer');
      } catch (e) {
        console.error(e);
      }
    }
    set({
      isLoggedIn: false,
      customerUsername: '',
      customerPhone: '',
      customerName: '',
      customerAvatar: '🌸',
      customerWaVerified: false,
      customerVerificationCode: '',
      profileModalOpen: false,
      checkoutModalOpen: false,
    });
  },

  // App Detail & Checkout Actions
  openAppDetail: (product: Product) => {
    const targetPath = getProductPath(product);
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    set({ detailProduct: product, viewMode: 'storefront' });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },
  closeAppDetail: () => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      window.history.pushState(null, '', '/');
    }
    set({ detailProduct: null });
  },
  openCheckout: (product: Product, variant?: string, duration?: string) => {
    const vName = variant || product.variants?.[0]?.name || '';
    const varObj = product.variants?.find((v) => v.name === vName);
    const dName = duration || varObj?.options[0]?.duration || product.prices[0]?.duration || '1 Bulan';
    set({
      selectedProduct: product,
      selectedVariant: vName,
      selectedDuration: dName,
      appliedVoucher: null,
      checkoutModalOpen: true,
    });
  },
  // Cart
  cart: getInitialCart(),
  cartModalOpen: false,
  openCartModal: () => set({ cartModalOpen: true }),
  closeCartModal: () => set({ cartModalOpen: false }),
  addToCart: (product: Product, variant?: string, duration?: string) => {
    const vName = variant || product.variants?.[0]?.name || '';
    const varObj = product.variants?.find((v) => v.name === vName);
    const dName = duration || varObj?.options[0]?.duration || product.prices[0]?.duration || '1 Bulan';
    const optObj = varObj?.options.find((o) => o.duration === dName);
    const flatObj = product.prices.find((p) => p.duration === dName);
    const price = optObj?.price ?? flatObj?.price ?? product.startingPrice;
    const itemId = `${product.id}::${vName}::${dName}`;

    const current = get().cart;
    const existing = current.find((c) => c.id === itemId);
    const nextCart = existing
      ? current.map((c) => (c.id === itemId ? { ...c, quantity: c.quantity + 1 } : c))
      : [...current, { id: itemId, product, variant: vName, duration: dName, price, quantity: 1 }];

    saveCartStorage(nextCart);
    set({ cart: nextCart });
  },
  removeFromCart: (itemId: string) => {
    const nextCart = get().cart.filter((c) => c.id !== itemId);
    saveCartStorage(nextCart);
    set({ cart: nextCart });
  },
  updateCartQty: (itemId: string, delta: number) => {
    const nextCart = get()
      .cart.map((c) => (c.id === itemId ? { ...c, quantity: c.quantity + delta } : c))
      .filter((c) => c.quantity > 0);
    saveCartStorage(nextCart);
    set({ cart: nextCart });
  },
  clearCart: () => {
    saveCartStorage([]);
    set({ cart: [] });
  },
  createCartOrder: (details) => {
    const { cart, appliedVoucher, orders, transactions, customers } = get();
    if (cart.length === 0) return null;

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let finalAmount = subtotal;
    if (appliedVoucher) {
      finalAmount = Math.max(0, Math.round(subtotal - (subtotal * appliedVoucher.discount) / 100));
    }

    const summaryItems = cart
      .map((item) => {
        const label = item.variant ? `${item.product.name} (${item.variant} - ${item.duration})` : `${item.product.name} (${item.duration})`;
        return item.quantity > 1 ? `${item.quantity}x ${label}` : label;
      })
      .join(', ');

    const newOrderId = `ORD-${1010 + orders.length + 1}`;
    const cleanWa = details.customerWa.replace(/\D/g, '');
    const newOrder: Order = {
      id: newOrderId,
      customerId: `CUST-${cleanWa.slice(-4) || '001'}`,
      customerName: details.customerName,
      customerWa: details.customerWa,
      customerEmail: details.customerEmail,
      device: details.device,
      location: details.location,
      product: summaryItems,
      duration: `${cart.reduce((s, i) => s + i.quantity, 0)} Item`,
      amount: finalAmount,
      status: 'new',
      createdAt: new Date().toISOString(),
      paymentMethod: details.paymentMethod,
      voucherCode: appliedVoucher?.code,
      deliveryMethod: 'both',
    };

    const newTransaction: Transaction = {
      id: `TRX-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString(),
      description: `Order #${newOrderId} - ${cart.length} item (${details.customerName})`,
      type: 'income',
      amount: finalAmount,
      status: 'pending',
    };

    const existingCustIndex = customers.findIndex(
      (c) => c.wa.replace(/\D/g, '') === cleanWa
    );
    let updatedCustomers = [...customers];
    if (existingCustIndex >= 0) {
      const cust = updatedCustomers[existingCustIndex];
      updatedCustomers[existingCustIndex] = {
        ...cust,
        name: details.customerName,
        totalOrders: cust.totalOrders + 1,
        totalSpend: cust.totalSpend + finalAmount,
        activeSubscriptions: [
          ...new Set([...cust.activeSubscriptions, ...cart.map((i) => i.product.name)]),
        ],
      };
    } else {
      updatedCustomers = [
        {
          id: newOrder.customerId,
          name: details.customerName,
          wa: details.customerWa,
          email: details.customerEmail || `${details.customerName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
          joinDate: new Date().toISOString(),
          totalOrders: 1,
          totalSpend: finalAmount,
          activeSubscriptions: cart.map((i) => i.product.name),
        },
        ...customers,
      ];
    }

    saveCartStorage([]);
    set({
      orders: [newOrder, ...orders],
      transactions: [newTransaction, ...transactions],
      customers: updatedCustomers,
      cart: [],
      cartModalOpen: false,
      appliedVoucher: null,
      invoiceModalOpen: true,
      currentInvoiceOrder: newOrder,
    });

    return newOrder;
  },

  closeCheckout: () =>
    set({
      checkoutModalOpen: false,
      selectedProduct: null,
      selectedVariant: '',
      appliedVoucher: null,
    }),
  setSelectedVariant: (variant: string) => set({ selectedVariant: variant }),
  setSelectedDuration: (duration: string) => set({ selectedDuration: duration }),
  applyVoucherCode: (code: string) => {
    const clean = code.trim().toUpperCase();
    const found = get().vouchers.find((v) => v.code === clean && v.isActive);
    if (!found) {
      return { success: false, message: 'Kode voucher tidak valid atau sudah kadaluarsa.' };
    }
    if (found.used >= found.quota) {
      return { success: false, message: 'Kuota voucher telah habis.' };
    }
    set({ appliedVoucher: found });
    return { success: true, message: `Voucher ${found.code} berhasil dipasang! Diskon ${found.discount}%` };
  },
  removeVoucher: () => set({ appliedVoucher: null }),

  createOrder: (details) => {
    const { selectedProduct, selectedVariant, selectedDuration, appliedVoucher, orders, transactions, customers } = get();
    if (!selectedProduct) throw new Error('Produk belum dipilih');

    const variantObj = selectedProduct.variants?.find((v) => v.name === selectedVariant);
    const matchedOpt = variantObj?.options.find((o) => o.duration === selectedDuration);
    const flatOpt = selectedProduct.prices.find((p) => p.duration === selectedDuration);
    const priceObj = matchedOpt || flatOpt || selectedProduct.prices[0];
    let finalAmount = priceObj.price;
    if (appliedVoucher) {
      const discount = Math.round((finalAmount * appliedVoucher.discount) / 100);
      finalAmount = Math.max(0, finalAmount - discount);
    }

    const orderId = `ORD-${String(orders.length + 1).padStart(3, '0')}`;
    const newOrder: Order = {
      id: orderId,
      customerId: `USR-${String(customers.length + 1).padStart(3, '0')}`,
      customerName: details.customerName,
      customerWa: details.customerWa,
      customerEmail: details.customerEmail,
      device: details.device,
      location: details.location,
      product: selectedProduct.name,
      duration: selectedDuration,
      amount: finalAmount,
      status: 'new',
      createdAt: new Date().toISOString(),
      paymentMethod: details.paymentMethod,
      voucherCode: appliedVoucher?.code,
    };

    const newTx: Transaction = {
      id: `TRX-${String(transactions.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      description: `Pembelian ${selectedProduct.name} (${selectedDuration}) - ${details.customerName}`,
      type: 'income',
      amount: finalAmount,
      status: 'success',
    };

    // Update customer spend/orders if exists or add new
    const updatedCustomers = [...customers];
    const cIndex = updatedCustomers.findIndex((c) => c.wa === details.customerWa);
    if (cIndex >= 0) {
      updatedCustomers[cIndex] = {
        ...updatedCustomers[cIndex],
        totalOrders: updatedCustomers[cIndex].totalOrders + 1,
        totalSpend: updatedCustomers[cIndex].totalSpend + finalAmount,
        activeSubscriptions: Array.from(
          new Set([...updatedCustomers[cIndex].activeSubscriptions, selectedProduct.name])
        ),
      };
    } else {
      updatedCustomers.push({
        id: newOrder.customerId,
        name: details.customerName,
        wa: details.customerWa,
        email: details.customerEmail,
        joinDate: new Date().toISOString().split('T')[0],
        totalOrders: 1,
        totalSpend: finalAmount,
        activeSubscriptions: [selectedProduct.name],
      });
    }

    set({
      orders: [newOrder, ...orders],
      transactions: [newTx, ...transactions],
      customers: updatedCustomers,
      checkoutModalOpen: false,
      invoiceModalOpen: true,
      currentInvoiceOrder: newOrder,
    });

    return newOrder;
  },

  addTestimonial: (review) => {
    const existing = get().testimonials;
    const newItem: Testimonial = {
      id: `REV-${Date.now().toString().slice(-5)}`,
      orderId: review.orderId,
      customerName: review.customerName.trim() || 'Sobat Aiyselle',
      product: review.product,
      rating: Math.min(5, Math.max(1, review.rating)),
      comment: review.comment.trim(),
      createdAt: new Date().toISOString(),
    };
    const filtered = existing.filter((t) => t.orderId !== review.orderId);
    const updated = [newItem, ...filtered];
    set({ testimonials: updated });
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('aiyselle_testimonials', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed saving testimonial', e);
      }
    }
    return newItem;
  },

  confirmOrderPaymentAuto: (orderId, credentials) => {
    set((state) => {
      const updatedOrders = state.orders.map((o) =>
        o.id === orderId
          ? {
            ...o,
            status: 'done' as const,
            accountUsername: credentials.username,
            accountPassword: credentials.password,
          }
          : o
      );
      const updatedCurrentInvoice =
        state.currentInvoiceOrder?.id === orderId
          ? {
            ...state.currentInvoiceOrder,
            status: 'done' as const,
            accountUsername: credentials.username,
            accountPassword: credentials.password,
          }
          : state.currentInvoiceOrder;

      return {
        orders: updatedOrders,
        currentInvoiceOrder: updatedCurrentInvoice,
      };
    });
  },

  closeInvoice: () => set({ invoiceModalOpen: false, currentInvoiceOrder: null }),
  setWarrantyPreselectedOrderId: (orderId: string | null) => set({ warrantyPreselectedOrderId: orderId }),
  openInvoiceForOrder: (order: Order) => set({ invoiceModalOpen: true, currentInvoiceOrder: order }),

  addWarrantyClaim: (claim) => {
    const newWarranty: Warranty = {
      id: `WRT-${String(get().warranties.length + 1).padStart(3, '0')}`,
      orderId: claim.orderId,
      customerId: `CUST-${claim.customerWa.replace(/\D/g, '').slice(-4) || '9999'}`,
      customerName: claim.customerName,
      customerWa: claim.customerWa,
      product: claim.product,
      issue: `${claim.preferredAction === 'refund' ? '[Minta Refund] ' : '[Minta Ganti Baru] '}${claim.issue}`,
      status: 'open',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
      preferredAction: claim.preferredAction,
      refundMethod: claim.refundMethod,
      refundAccount: claim.refundAccount,
      refundAccountName: claim.refundAccountName,
      proofUrl: claim.proofUrl,
      isSellerFault: claim.isSellerFault,
    };

    set((state) => ({
      warranties: [newWarranty, ...state.warranties],
    }));

    return newWarranty;
  },

  // Order & Admin Actions
  setOrders: (orders) => set({ orders }),
  uploadPaymentProof: (orderId: string, proofUrl: string) => {
    set((state) => {
      const now = new Date().toISOString();
      const updatedOrders = state.orders.map((o) =>
        o.id === orderId
          ? {
            ...o,
            status: 'processing' as const,
            paymentProofUrl: proofUrl,
            proofUploadedAt: now,
          }
          : o
      );
      const updatedInvoice =
        state.currentInvoiceOrder?.id === orderId
          ? {
            ...state.currentInvoiceOrder,
            status: 'processing' as const,
            paymentProofUrl: proofUrl,
            proofUploadedAt: now,
          }
          : state.currentInvoiceOrder;

      return {
        orders: updatedOrders,
        currentInvoiceOrder: updatedInvoice,
      };
    });
  },

  updateOrderStatus: (id: string, status: Order['status']) => {
    set((state) => ({
      orders: state.orders.map((o) => (o.id === id ? { ...o, status } : o)),
      currentInvoiceOrder:
        state.currentInvoiceOrder?.id === id
          ? { ...state.currentInvoiceOrder, status }
          : state.currentInvoiceOrder,
    }));
  },

  updateOrderAccount: (id: string, username: string, password: string, profilePin?: string) => {
    set((state) => {
      const orderToUpdate = state.orders.find((o) => o.id === id);
      const rules = orderToUpdate ? getAppRules(orderToUpdate.product, orderToUpdate.duration).rules : [];

      const updatedOrders = state.orders.map((o) =>
        o.id === id
          ? {
            ...o,
            accountUsername: username,
            accountPassword: password,
            accountProfilePin: profilePin || o.accountProfilePin,
            accountRules: rules,
            status: 'done' as const,
          }
          : o
      );

      const updatedInvoice =
        state.currentInvoiceOrder?.id === id
          ? {
            ...state.currentInvoiceOrder,
            accountUsername: username,
            accountPassword: password,
            accountProfilePin: profilePin || state.currentInvoiceOrder.accountProfilePin,
            accountRules: rules,
            status: 'done' as const,
          }
          : state.currentInvoiceOrder;

      return {
        orders: updatedOrders,
        currentInvoiceOrder: updatedInvoice,
      };
    });
  },

  addManualOrder: (order: Order) => {
    set((state) => {
      // Also add or update customer automatically
      const existingCustomer = state.customers.find(
        (c) => c.wa === order.customerWa || (order.customerEmail && c.email === order.customerEmail)
      );

      let updatedCustomers = [...state.customers];
      if (existingCustomer) {
        updatedCustomers = updatedCustomers.map((c) =>
          c.id === existingCustomer.id
            ? {
              ...c,
              totalOrders: c.totalOrders + 1,
              totalSpend: c.totalSpend + order.amount,
              activeSubscriptions: Array.from(new Set([...c.activeSubscriptions, order.product])),
            }
            : c
        );
      } else {
        updatedCustomers.push({
          id: order.customerId || `USR-${Date.now().toString().slice(-4)}`,
          name: order.customerName,
          wa: order.customerWa,
          email: order.customerEmail || `${order.customerWa}@aiyselle.id`,
          joinDate: new Date().toISOString().split('T')[0],
          totalOrders: 1,
          totalSpend: order.amount,
          activeSubscriptions: [order.product],
        });
      }

      const newTx: Transaction = {
        id: `TRX-${String(state.transactions.length + 1).padStart(3, '0')}`,
        date: new Date().toISOString().split('T')[0],
        description: `Order Manual #${order.id} (${order.product} ${order.duration}) - ${order.customerName}`,
        type: 'income',
        amount: order.amount,
        status: order.status === 'done' || order.status === 'processing' ? 'success' : 'pending',
      };

      return {
        orders: [order, ...state.orders],
        customers: updatedCustomers,
        transactions: [newTx, ...state.transactions],
      };
    });
  },

  updateOrder: (id: string, updates: Partial<Order>) => {
    set((state) => {
      const updatedOrders = state.orders.map((o) => (o.id === id ? { ...o, ...updates } : o));
      const updatedInvoice =
        state.currentInvoiceOrder?.id === id
          ? { ...state.currentInvoiceOrder, ...updates }
          : state.currentInvoiceOrder;

      return {
        orders: updatedOrders,
        currentInvoiceOrder: updatedInvoice,
      };
    });
  },

  deleteOrder: (id: string) => {
    set((state) => ({
      orders: state.orders.filter((o) => o.id !== id),
      currentInvoiceOrder: state.currentInvoiceOrder?.id === id ? null : state.currentInvoiceOrder,
    }));
  },

  // Customer Management actions
  addCustomer: (customer: Customer) => {
    set((state) => ({
      customers: [customer, ...state.customers],
    }));
  },

  updateCustomer: (id: string, updates: Partial<Customer>) => {
    set((state) => ({
      customers: state.customers.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
  },

  deleteCustomer: (id: string) => {
    set((state) => ({
      customers: state.customers.filter((c) => c.id !== id),
    }));
  },

  handleWarrantyAction: (id, actionType, details) => {
    set((state) => {
      const warranty = state.warranties.find((w) => w.id === id);
      if (!warranty) return state;

      let updatedOrders = [...state.orders];
      let updatedTransactions = [...state.transactions];

      const refundNominal = details?.refundAmount ?? (updatedOrders.find((o) => o.id === warranty.orderId)?.amount || 0);

      if (actionType === 'refund') {
        const order = updatedOrders.find((o) => o.id === warranty.orderId);
        if (order) {
          updatedOrders = updatedOrders.map((o) =>
            o.id === order.id ? { ...o, status: 'refunded' as const } : o
          );
        }
        updatedTransactions = [
          {
            id: `TRX-${String(updatedTransactions.length + 1).padStart(3, '0')}`,
            date: new Date().toISOString().split('T')[0],
            description: `Refund Garansi #${id} (${warranty.product}) - ${warranty.customerName} (${warranty.refundMethod || 'Transfer'})`,
            type: 'expense',
            amount: refundNominal,
            status: 'success',
          },
          ...updatedTransactions,
        ];
      } else if (actionType === 'replace' && details?.newCredentials) {
        const order = updatedOrders.find((o) => o.id === warranty.orderId);
        if (order) {
          updatedOrders = updatedOrders.map((o) =>
            o.id === order.id
              ? {
                ...o,
                accountUsername: details.newCredentials?.username,
                accountPassword: details.newCredentials?.password || o.accountPassword,
                accountProfilePin: details.newCredentials?.pin || o.accountProfilePin,
                status: 'done' as const,
              }
              : o
          );
        }
      }

      return {
        warranties: state.warranties.map((w) =>
          w.id === id
            ? {
              ...w,
              status: 'resolved',
              refundAmount: actionType === 'refund' ? refundNominal : w.refundAmount,
              refundProofUrl: details?.refundProofUrl || w.refundProofUrl,
              solution:
                details?.solutionNote ||
                (actionType === 'replace'
                  ? 'Akun baru telah dikirimkan ke WhatsApp customer 🌸'
                  : actionType === 'refund'
                    ? `Dana sebesar Rp ${refundNominal.toLocaleString('id-ID')} telah di-refund ke ${w.refundMethod || 'rekening'} customer 💕`
                    : 'Kendala telah diselesaikan dengan ramah.'),
            }
            : w
        ),
        orders: updatedOrders,
        transactions: updatedTransactions,
      };
    });
  },

  sendRenewalReminder: (id: string) => {
    set((state) => ({
      renewals: state.renewals.map((r) => (r.id === id ? { ...r, notified: true } : r)),
    }));
  },

  addVoucher: (voucher) => {
    set((state) => ({
      vouchers: [
        {
          ...voucher,
          id: `VCH-${String(state.vouchers.length + 1).padStart(3, '0')}`,
          used: 0,
        },
        ...state.vouchers,
      ],
    }));
  },

  toggleVoucher: (id: string) => {
    set((state) => ({
      vouchers: state.vouchers.map((v) => (v.id === id ? { ...v, isActive: !v.isActive } : v)),
    }));
  },

  // X Social Listening
  openQuickReply: (tweet: Tweet) =>
    set({
      quickReplyModalOpen: true,
      activeReplyTweet: tweet,
    }),
  closeQuickReply: () =>
    set({
      quickReplyModalOpen: false,
      activeReplyTweet: null,
    }),

  updateTweetStatus: (id: string, status: Tweet['status']) => {
    set((state) => ({
      tweets: state.tweets.map((t) => (t.id === id ? { ...t, status } : t)),
    }));
  },

  updateXSettings: (settings: Partial<XSettings>) => {
    if (typeof window !== 'undefined' && settings.apiKey !== undefined) {
      localStorage.setItem('aiyselle_x_bearer_token', settings.apiKey);
    }
    set((state) => ({
      xSettings: { ...state.xSettings, ...settings },
    }));
  },

  toggleWatchedProduct: (productId: string) => {
    set((state) => {
      const list = state.xSettings.watchedProducts;
      const nextList = list.includes(productId)
        ? list.filter((p) => p !== productId)
        : [...list, productId];
      return {
        xSettings: { ...state.xSettings, watchedProducts: nextList },
      };
    });
  },

  addTag: (type, value) => {
    if (!value.trim()) return;
    const clean = value.trim();
    set((state) => {
      const key =
        type === 'hashtag'
          ? 'hashtags'
          : type === 'buyKeyword'
            ? 'buyKeywords'
            : 'ignoreKeywords';
      if (state.xSettings[key].includes(clean)) return state;
      return {
        xSettings: {
          ...state.xSettings,
          [key]: [...state.xSettings[key], clean],
        },
      };
    });
  },

  removeTag: (type, value) => {
    set((state) => {
      const key =
        type === 'hashtag'
          ? 'hashtags'
          : type === 'buyKeyword'
            ? 'buyKeywords'
            : 'ignoreKeywords';
      return {
        xSettings: {
          ...state.xSettings,
          [key]: state.xSettings[key].filter((item) => item !== value),
        },
      };
    });
  },

  triggerScrapeSimulation: () => {
    get().fetchLiveXLeads();
  },

  fetchLiveXLeads: async (query?: string, customToken?: string) => {
    set({ isScraping: true });
    try {
      const q = query || 'netflix OR spotify OR canva OR wetv';
      const activeToken =
        customToken ??
        get().xSettings.apiKey ??
        (typeof window !== 'undefined' ? localStorage.getItem('aiyselle_x_bearer_token') : '') ??
        '';

      const headers: Record<string, string> = {};
      if (activeToken) {
        headers['x-bearer-token'] = activeToken;
      }

      const res = await fetch(`/api/x-leads?query=${encodeURIComponent(q)}`, { headers });
      const result = await res.json();
      if (result.success && Array.isArray(result.data)) {
        const sourceLabel =
          result.source === 'official_x_api_v2'
            ? '🟢 Official X API v2 (Live)'
            : '🟢 Radar Real-Time Live Stream';

        set({
          isScraping: false,
          lastScrapedAt: `${sourceLabel} • ${new Date().toLocaleTimeString('id-ID')}`,
          tweets: result.data,
        });
        return { success: true, source: result.source, data: result.data };
      } else {
        throw new Error(result.message || 'Gagal mengambil data live');
      }
    } catch (err: any) {
      set({
        isScraping: false,
        lastScrapedAt: `Radar Stream • ${new Date().toLocaleTimeString('id-ID')}`,
      });
      return { success: false, error: err?.message };
    }
  },

  testXConnection: async (token?: string) => {
    const activeToken =
      token ??
      get().xSettings.apiKey ??
      (typeof window !== 'undefined' ? localStorage.getItem('aiyselle_x_bearer_token') : '') ??
      '';

    if (!activeToken) {
      return {
        success: false,
        valid: false,
        message: 'Bearer Token X belum diisi! Silakan tempel token API X Anda terlebih dahulu.',
      };
    }

    try {
      const res = await fetch('/api/x-leads?action=test', {
        headers: {
          'x-bearer-token': activeToken,
        },
      });
      const data = await res.json();
      return data;
    } catch (err: any) {
      return {
        success: false,
        valid: false,
        message: `Koneksi gagal: ${err.message}`,
      };
    }
  },
}));
