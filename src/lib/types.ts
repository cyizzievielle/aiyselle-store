// ============================================================
// Aiyselle Store — TypeScript Types
// ============================================================

export interface ProductPriceItem {
  duration: string;
  price: number;
  note?: string;
}

export interface ProductVariant {
  name: string; // e.g. "1P1U", "1P2U", "Sharing", "Private", "Famplan", "Indplan", "Platinum", "Lifetime EDU"
  options: ProductPriceItem[];
}

export interface Product {
  id: string;
  name: string;
  logo: string;
  logoUrl?: string;
  category: string;
  description: string;
  originalPrice: number;
  startingPrice: number;
  prices: { duration: string; price: number; variant?: string }[];
  variants?: ProductVariant[];
  badge?: string;
  color: string;
  gradient?: string;
}

export interface CartItem {
  id: string; // `${product.id}::${variant}::${duration}`
  product: Product;
  variant: string;
  duration: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerWa: string;
  customerEmail?: string;
  device?: string;
  location?: string;
  product: string;
  duration: string;
  amount: number;
  status: 'new' | 'processing' | 'done' | 'refunded';
  createdAt: string;
  accountUsername?: string;
  accountPassword?: string;
  paymentMethod: string;
  voucherCode?: string;
  paymentProofUrl?: string;
  proofUploadedAt?: string;
  accountProfilePin?: string;
  accountRules?: string[];
  deliveryMethod?: 'web' | 'wa' | 'both';
  notes?: string;
  expireDate?: string;
}

export interface Customer {
  id: string;
  name: string;
  wa: string;
  email: string;
  avatar?: string;
  waVerified?: boolean;
  joinDate: string;
  totalOrders: number;
  totalSpend: number;
  activeSubscriptions: string[];
  notes?: string;
}

export interface CustomerAccount {
  id: string;
  username: string;
  displayName: string;
  phone: string;
  avatar: string;
  banner?: string;
  waVerified: boolean;
  createdAt: string;
}

export interface Warranty {
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  customerWa: string;
  product: string;
  issue: string;
  status: 'open' | 'processing' | 'resolved';
  createdAt: string;
  solution?: string;
  preferredAction?: 'replace' | 'refund';
  refundMethod?: string;
  refundAccount?: string;
  refundAccountName?: string;
  refundAmount?: number;
  refundProofUrl?: string;
  proofUrl?: string;
  isSellerFault?: boolean;
}

export interface Renew {
  id: string;
  customerId: string;
  customerName: string;
  customerWa: string;
  product: string;
  expiredAt: string;
  daysLeft: number;
  amount: number;
  notified: boolean;
}

export interface Voucher {
  id: string;
  code: string;
  discount: number;
  quota: number;
  used: number;
  expiredAt: string;
  isActive: boolean;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  type: 'income' | 'expense';
  amount: number;
  status: 'success' | 'pending' | 'failed';
}

export interface Tweet {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  text: string;
  postedAt: string;
  likes: number;
  retweets: number;
  tweetUrl: string;
  matchedKeywords: string[];
  product: string;
  status: 'new' | 'followed' | 'done';
}

export interface XSettings {
  apiKey: string;
  scraperUrl: string;
  hashtags: string[];
  buyKeywords: string[];
  ignoreKeywords: string[];
  watchedProducts: string[];
}

export interface Testimonial {
  id: string;
  orderId: string;
  customerName: string;
  product: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReplyTemplate {
  id: string;
  name: string;
  text: string;
}

export type ViewMode = 'storefront' | 'warranty' | 'history' | 'admin';
export type AdminTab =
  | 'overview'
  | 'orders'
  | 'finance'
  | 'warranty'
  | 'renew'
  | 'vouchers'
  | 'customers'
  | 'x-leads'
  | 'website-orders'
  | 'music';

export interface AppStoreState {
  viewMode: ViewMode;
  adminTab: AdminTab;
  
  // Customer Auth & Profile
  isLoggedIn: boolean;
  customerUsername: string;
  customerPhone: string;
  customerName: string;
  customerAvatar: string;
  customerBanner: string;
  customerWaVerified: boolean;
  customerVerificationCode: string;
  profileModalOpen: boolean;
  otpModalOpen: boolean;
  tempPhone: string;
  
  // Admin Auth (Server-verified HttpOnly session)
  isAdminAuthenticated: boolean;
  adminPasswordModalOpen: boolean;
  openAdminAuthModal: () => void;
  closeAdminAuthModal: () => void;
  loginAdmin: (password: string) => Promise<{ success: boolean; message?: string }>;
  checkAdminSession: () => Promise<boolean>;
  logoutAdmin: () => void;
  changeAdminPassword: (newPass: string) => Promise<{ success: boolean; message?: string }>;
  
  // Cart
  cart: CartItem[];
  cartModalOpen: boolean;
  openCartModal: () => void;
  closeCartModal: () => void;
  addToCart: (product: Product, variant?: string, duration?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQty: (itemId: string, delta: number) => void;
  clearCart: () => void;
  createCartOrder: (details: {
    customerName: string;
    customerWa: string;
    customerEmail?: string;
    device?: string;
    location?: string;
    paymentMethod: string;
  }) => Order | null;

  // Storefront, Warranty & History
  warrantyPreselectedOrderId: string | null;
  selectedProduct: Product | null;
  selectedVariant: string;
  selectedDuration: string;
  appliedVoucher: Voucher | null;
  checkoutModalOpen: boolean;
  detailProduct: Product | null;
  invoiceModalOpen: boolean;
  currentInvoiceOrder: Order | null;
  
  // Quick Reply
  quickReplyModalOpen: boolean;
  activeReplyTweet: Tweet | null;
  
  // Data
  products: Product[];
  orders: Order[];
  customers: Customer[];
  warranties: Warranty[];
  testimonials: Testimonial[];
  renewals: Renew[];
  vouchers: Voucher[];
  transactions: Transaction[];
  tweets: Tweet[];
  xSettings: XSettings;
  replyTemplates: ReplyTemplate[];
  isScraping: boolean;
  lastScrapedAt: string;

  // Actions
  setViewMode: (mode: ViewMode) => void;
  setAdminTab: (tab: AdminTab) => void;
  setWarrantyPreselectedOrderId: (orderId: string | null) => void;
  openOtpModal: (phone?: string) => void;
  closeOtpModal: () => void;
  openProfileModal: () => void;
  closeProfileModal: () => void;
  updateCustomerProfile: (data: {
    name?: string;
    phone?: string;
    avatar?: string;
    banner?: string;
    waVerified?: boolean;
  }) => void;
  sendWaVerificationCode: (phone: string, name?: string) => Promise<any>;
  verifyWaCode: (
    phone: string,
    code: string
  ) => Promise<{ success: boolean; message: string; otpProofToken?: string }>;
  verifyOtp: (code: string) => boolean;
  loginCustomer: (
    phone: string,
    name?: string,
    avatar?: string,
    extra?: { username?: string; waVerified?: boolean; banner?: string }
  ) => void;
  logout: () => void;
  
  openAppDetail: (product: Product) => void;
  closeAppDetail: () => void;
  openCheckout: (product: Product, variant?: string, duration?: string) => void;
  closeCheckout: () => void;
  openInvoiceForOrder: (order: Order) => void;
  setSelectedVariant: (variant: string) => void;
  setSelectedDuration: (duration: string) => void;
  applyVoucherCode: (code: string) => { success: boolean; message: string };
  removeVoucher: () => void;
  createOrder: (details: {
    customerName: string;
    customerWa: string;
    customerEmail: string;
    paymentMethod: string;
    device?: string;
    location?: string;
  }) => Order;
  confirmOrderPaymentAuto: (orderId: string, credentials: { username: string; password: string }) => void;
  closeInvoice: () => void;
  addWarrantyClaim: (claim: {
    orderId: string;
    customerName: string;
    customerWa: string;
    product: string;
    issue: string;
    preferredAction: 'replace' | 'refund';
    refundMethod?: string;
    refundAccount?: string;
    refundAccountName?: string;
    proofUrl?: string;
    isSellerFault?: boolean;
  }) => Warranty;
  addTestimonial: (review: {
    orderId: string;
    customerName: string;
    product: string;
    rating: number;
    comment: string;
  }) => Testimonial;
  
  // Admin & Order actions
  setOrders: (orders: Order[]) => void;
  uploadPaymentProof: (orderId: string, proofUrl: string) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  updateOrderAccount: (id: string, username: string, password: string, profilePin?: string) => void;
  addManualOrder: (order: Order) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  deleteOrder: (id: string) => void;

  // Customer Management actions
  addCustomer: (customer: Customer) => void;
  updateCustomer: (id: string, updates: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;

  // Warranty resolution
  handleWarrantyAction: (
    id: string,
    actionType: 'replace' | 'refund' | 'resolve',
    details?: {
      solutionNote?: string;
      refundAmount?: number;
      refundProofUrl?: string;
      newCredentials?: { username: string; password?: string; pin?: string };
    }
  ) => void;
  sendRenewalReminder: (id: string) => void;
  addVoucher: (voucher: Omit<Voucher, 'id' | 'used'>) => void;
  toggleVoucher: (id: string) => void;
  
  // X Listening actions
  openQuickReply: (tweet: Tweet) => void;
  closeQuickReply: () => void;
  updateTweetStatus: (id: string, status: Tweet['status']) => void;
  updateXSettings: (settings: Partial<XSettings>) => void;
  toggleWatchedProduct: (productId: string) => void;
  addTag: (type: 'hashtag' | 'buyKeyword' | 'ignoreKeyword', value: string) => void;
  removeTag: (type: 'hashtag' | 'buyKeyword' | 'ignoreKeyword', value: string) => void;
  fetchLiveXLeads: (query?: string, customToken?: string) => Promise<any>;
  testXConnection: (token?: string) => Promise<{ success: boolean; message: string; status?: number }>;
}
