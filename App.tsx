import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuthStore } from '@/stores/authStore';
import { createBookingRecord, fetchListings, filterListings } from '@/services/rentalService';

// ─── Types ────────────────────────────────────────────────────────────────────
type Screen =
  | 'home' | 'search' | 'cart' | 'services' | 'profile'
  | 'detail' | 'checkout' | 'tracking' | 'support'
  | 'active' | 'return' | 'damage' | 'receipt' | 'notifications'
  | 'provider' | 'booking' | 'login' | 'past' | 'settings';

type ToolSpec = { id: string; name: string; value: string };
type Tool = {
  id: string; name: string; description: string;
  category: string; shopName: string; rating: number;
  reviewCount: number; dailyRate: number; securityDeposit: number;
  specifications: ToolSpec[];
};
type CartItem = { tool: Tool; days: number };
type Order = {
  id: string; orderNumber: string; toolName: string;
  status: string; totalAmount: number; returnDate?: string;
};
type Service = {
  id: string; category: string; name: string;
  rating: number; jobs: number; verified: boolean;
  price: number; description: string; icon: string; availability: string;
};

// ─── Static Data ──────────────────────────────────────────────────────────────
const TOOLS: Tool[] = [
  {
    id: 'tool-1', name: 'DEWALT DCD791B 20V Brushless Drill',
    description: 'Professional 20V brushless cordless drill/driver with high performance motor. Perfect for construction, renovation, and DIY projects.',
    category: 'Drilling Tools', shopName: 'Katraj Tool Hub',
    rating: 4.8, reviewCount: 42, dailyRate: 800, securityDeposit: 1500,
    specifications: [
      { id: 's1', name: 'Voltage', value: '20V' },
      { id: 's2', name: 'Motor Type', value: 'Brushless' },
      { id: 's3', name: 'Max Torque', value: '460 in-lbs' },
      { id: 's4', name: 'Speed', value: '0-550 / 0-2000 RPM' },
      { id: 's5', name: 'Chuck Size', value: '1/2 inch' },
    ],
  },
  {
    id: 'tool-2', name: 'Bosch GSB 18V-28 Professional Hammer Drill',
    description: 'Powerful 18V hammer drill for drilling into concrete, brick, and stone. Includes 2 batteries and charger.',
    category: 'Drilling Tools', shopName: 'Narhe Industrial Tools',
    rating: 4.6, reviewCount: 38, dailyRate: 650, securityDeposit: 1200,
    specifications: [
      { id: 's1', name: 'Voltage', value: '18V' },
      { id: 's2', name: 'Impact Energy', value: '1.7 J' },
      { id: 's3', name: 'Max Torque', value: '55 Nm' },
      { id: 's4', name: 'Chuck Capacity', value: '13 mm' },
    ],
  },
  {
    id: 'tool-3', name: 'Makita GA4030 100mm Angle Grinder',
    description: '100mm angle grinder for cutting, grinding, and polishing metal and stone.',
    category: 'Power Tools', shopName: 'Katraj Tool Hub',
    rating: 4.5, reviewCount: 56, dailyRate: 550, securityDeposit: 800,
    specifications: [
      { id: 's1', name: 'Disc Diameter', value: '100mm' },
      { id: 's2', name: 'Input Power', value: '840W' },
      { id: 's3', name: 'No Load Speed', value: '11,000 RPM' },
    ],
  },
  {
    id: 'tool-4', name: 'Karcher K2 Compact Pressure Washer',
    description: 'Compact electric pressure washer for cleaning patios, cars, and garden furniture.',
    category: 'Cleaning Equipment', shopName: 'Katraj Tool Hub',
    rating: 4.3, reviewCount: 45, dailyRate: 400, securityDeposit: 500,
    specifications: [
      { id: 's1', name: 'Max Pressure', value: '110 bar' },
      { id: 's2', name: 'Flow Rate', value: '360 L/h' },
      { id: 's3', name: 'Power Input', value: '1.4 kW' },
    ],
  },
  {
    id: 'tool-5', name: 'Hilti TE 30-A36 Rotary Hammer',
    description: 'Professional 36V cordless rotary hammer for heavy-duty concrete drilling.',
    category: 'Drilling Tools', shopName: 'Pune Tool Rental',
    rating: 4.9, reviewCount: 18, dailyRate: 1100, securityDeposit: 2500,
    specifications: [
      { id: 's1', name: 'Voltage', value: '36V' },
      { id: 's2', name: 'Impact Energy', value: '3.2 J' },
      { id: 's3', name: 'Chuck Type', value: 'SDS-plus' },
    ],
  },
  {
    id: 'tool-6', name: 'Little Giant Velocity Ladder System',
    description: 'Multi-position ladder that converts into step, extension, staircase, and scaffold.',
    category: 'Ladders', shopName: 'Narhe Industrial Tools',
    rating: 4.6, reviewCount: 29, dailyRate: 500, securityDeposit: 800,
    specifications: [
      { id: 's1', name: 'Material', value: 'Aluminum' },
      { id: 's2', name: 'Max Height', value: '4.9 m' },
      { id: 's3', name: 'Load Capacity', value: '150 kg' },
    ],
  },
];

const ACTIVE_ORDERS: Order[] = [
  { id: 'o1', orderNumber: 'SR-2026-001247', toolName: 'DEWALT DCD791B Drill', status: 'Active Rental', totalAmount: 3198 },
  { id: 'o4', orderNumber: 'SR-2026-001332', toolName: 'Black & Decker Circular Saw', status: 'Requested', totalAmount: 2708 },
];

const PAST_ORDERS: Order[] = [
  { id: 'o2', orderNumber: 'SR-2026-001156', toolName: 'Makita GA4030 Angle Grinder', status: 'Completed', totalAmount: 1898, returnDate: '12 Aug 2026' },
  { id: 'o3', orderNumber: 'SR-2026-001089', toolName: 'Karcher K2 Pressure Washer', status: 'Completed', totalAmount: 948, returnDate: '29 Jul 2026' },
];

const SERVICES: Service[] = [
  { id: 'srv-1', category: 'Electrician', name: 'Rajesh Kumar', rating: 4.9, jobs: 126, verified: true, price: 499, description: 'Trusted electrician serving South Pune with same-day availability. Expert in wiring, switches, and panel repairs.', icon: '⚡', availability: 'Available today' },
  { id: 'srv-2', category: 'Plumber', name: 'Amit Sharma', rating: 4.7, jobs: 84, verified: true, price: 399, description: 'Expert plumbing repairs, pipe fitting, and leak fixing across NCR. 24-hour emergency service available.', icon: '🔧', availability: 'Available tomorrow' },
  { id: 'srv-3', category: 'Carpenter', name: 'Vikram Singh', rating: 4.8, jobs: 210, verified: true, price: 599, description: 'Custom furniture assembly, wood repair, and bespoke carpentry with premium finishes.', icon: '🪚', availability: 'Available today' },
  { id: 'srv-4', category: 'Painter', name: 'Manoj Paints & Co.', rating: 4.5, jobs: 56, verified: false, price: 899, description: 'Interior and exterior house painting services with premium quality paint and finishes.', icon: '🖌️', availability: 'Available next week' },
  { id: 'srv-5', category: 'AC Technician', name: 'CoolBreeze Services', rating: 4.7, jobs: 143, verified: true, price: 349, description: 'AC servicing, gas refilling, and installation. All brands covered with 30-day service warranty.', icon: '❄️', availability: 'Available today' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const money = (v: number) => `₹${v.toLocaleString('en-IN')}`;

// ─── Color palette ────────────────────────────────────────────────────────────
const C = {
  bg: '#FFFFFF', bgAlt: '#F9FAFB', surface: '#F5F3FF',
  midnight: '#111827', textSec: '#4B5563', textTert: '#9CA3AF',
  violet: '#7C3AED', violetLight: '#EDE9FE',
  border: '#E5E7EB', borderLight: '#F3F4F6',
  success: '#22C55E', successBg: '#ECFDF5',
  white: '#FFFFFF',
};

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [history, setHistory] = useState<Screen[]>(['home']);
  const screen = history[history.length - 1];

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Tool | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [rentalDays, setRentalDays] = useState(3);
  const [listings, setListings] = useState<Tool[]>(TOOLS);
  const [listingsLoading, setListingsLoading] = useState(false);
  const [listingsError, setListingsError] = useState<string | null>(null);
  const [isDemoData, setIsDemoData] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authFullName, setAuthFullName] = useState('');

  const {
    user,
    isAuthenticated,
    isLoading: authLoading,
    isConfigured: supabaseConfigured,
    error: authError,
    infoMessage: authInfo,
    initializeAuth,
    login,
    register,
    forgotPassword,
    logout,
    clearMessages,
  } = useAuthStore();

  const loadListings = async () => {
    setListingsLoading(true);
    setListingsError(null);
    const res = await fetchListings(TOOLS);
    setListings(res.data);
    setIsDemoData(res.isDemo);
    if (res.error) setListingsError(res.error);
    setListingsLoading(false);
  };

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    initializeAuth().then((unsub) => {
      cleanup = unsub;
    });
    loadListings();
    return () => {
      if (cleanup) cleanup();
    };
  }, [initializeAuth]);

  const results = useMemo(() => {
    if (!query.trim()) return [] as Tool[];
    return filterListings(listings, query);
  }, [query, listings]);

  // ── Navigation ──
  const nav = (next: Screen) => {
    const roots: Screen[] = ['home', 'search', 'services', 'profile'];
    if (roots.includes(next)) setHistory([next]);
    else setHistory(prev => [...prev, next]);
  };

  const goBack = () =>
    setHistory(prev => (prev.length > 1 ? prev.slice(0, -1) : ['home']));

  const openTool = (tool: Tool) => {
    setSelected(tool);
    setRentalDays(3);
    nav('detail');
  };

  const addToCart = () => {
    if (!selected) return;
    setCart(prev => {
      const exists = prev.find(i => i.tool.id === selected.id);
      if (exists) return prev.map(i => i.tool.id === selected.id ? { ...i, days: rentalDays } : i);
      return [...prev, { tool: selected, days: rentalDays }];
    });
    nav('cart');
  };

  const removeFromCart = (toolId: string) =>
    setCart(prev => prev.filter(i => i.tool.id !== toolId));

  // ── Header ──
  const headerTitle = (): string => {
    const map: Partial<Record<Screen, string>> = {
      home: 'Smart Rental', search: 'Search', cart: 'Your Cart',
      services: 'Services', profile: 'Profile', detail: 'Tool Details',
      checkout: 'Checkout', tracking: 'Order Confirmed', support: 'Help & Support',
      active: 'Active Rentals', past: 'Past Orders', settings: 'Settings',
      return: 'Return Rental', damage: 'Report Damage', receipt: 'Receipt',
      notifications: 'Notifications',
      provider: selectedService ? `${selectedService.category} Provider` : 'Provider',
      booking: selectedService ? `Book ${selectedService.name}` : 'Book Service',
      login: 'Welcome Back',
    };
    return map[screen] ?? 'Smart Rental';
  };

  const isRoot = ['home', 'search', 'services', 'profile'].includes(screen);
  const showBottom = ['home', 'search', 'services', 'profile', 'active', 'past', 'notifications', 'settings', 'support'].includes(screen);

  // ── Render helpers ──
  const ToolCard = ({ tool }: { tool: Tool }) => (
    <TouchableOpacity style={S.card} onPress={() => openTool(tool)} activeOpacity={0.7}>
      <View style={S.toolThumb}>
        <Text style={{ fontSize: 32 }}>🛠️</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={S.cardTitle} numberOfLines={2}>{tool.name}</Text>
        <Text style={S.muted}>{tool.shopName} · ⭐ {tool.rating}</Text>
        <Text style={S.price}>{money(tool.dailyRate)} <Text style={S.muted}>/ day</Text></Text>
      </View>
    </TouchableOpacity>
  );

  // ── Screen content ──
  const renderContent = () => {
    // HOME
    if (screen === 'home') return (
      <>
        <Text style={S.greeting}>
          {isAuthenticated && user ? `Welcome, ${user.fullName} 👋` : 'Good morning 👋'}
        </Text>
        <Text style={S.pageTitle}>What do you need to rent?</Text>

        {isDemoData && (
          <View style={S.noticeBanner}>
            <Text style={S.noticeText}>
              {supabaseConfigured
                ? 'Showing demo catalog (no live listings found in Supabase yet).'
                : 'Demo Mode: Configure EXPO_PUBLIC_SUPABASE_URL & EXPO_PUBLIC_SUPABASE_ANON_KEY in .env for live data.'}
            </Text>
          </View>
        )}

        {listingsError && (
          <View style={S.errorBanner}>
            <Text style={S.errorText}>{listingsError}</Text>
            <TouchableOpacity onPress={loadListings}>
              <Text style={S.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={S.searchFake}
          onPress={() => nav('search')}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Search tools and equipment"
        >
          <Text style={S.muted}>⌕  Search tools, equipment...</Text>
        </TouchableOpacity>

        <View style={S.banner}>
          <Text style={S.bannerTitle}>Rent smarter. Build faster.</Text>
          <Text style={S.bannerSub}>Professional tools delivered to your door.</Text>
          <TouchableOpacity onPress={() => nav('search')}>
            <Text style={S.bannerLink}>Explore tools →</Text>
          </TouchableOpacity>
        </View>

        <Text style={S.section}>Popular near you</Text>
        {listingsLoading ? (
          <ActivityIndicator size="small" color={C.violet} style={{ marginVertical: 20 }} />
        ) : (
          listings.slice(0, 4).map(t => <ToolCard tool={t} key={t.id} />)
        )}
      </>
    );

    // SEARCH
    if (screen === 'search') return (
      <>
        <TextInput
          style={S.searchBox}
          value={query}
          onChangeText={setQuery}
          placeholder="Search tools or categories…"
          placeholderTextColor={C.textTert}
          autoFocus={false}
          returnKeyType="search"
        />
        {query.trim() && results.length === 0 ? (
          <View style={S.empty}>
            <Text style={{ fontSize: 48 }}>🔍</Text>
            <Text style={S.pageTitle}>No results found</Text>
            <Text style={S.muted}>Try a different search term.</Text>
          </View>
        ) : results.length > 0 ? (
          results.map(t => <ToolCard tool={t} key={t.id} />)
        ) : (
          <>
            <Text style={S.section}>All Tools</Text>
            {TOOLS.map(t => <ToolCard tool={t} key={t.id} />)}
          </>
        )}
      </>
    );

    // TOOL DETAIL
    if (screen === 'detail' && selected) return (
      <>
        <View style={S.hero}>
          <Text style={{ fontSize: 80 }}>🛠️</Text>
        </View>
        <Text style={S.pageTitle}>{selected.name}</Text>
        <Text style={S.muted}>⭐ {selected.rating} · {selected.reviewCount} reviews · {selected.shopName}</Text>
        <Text style={[S.body, { marginTop: 12 }]}>{selected.description}</Text>

        <View style={S.infoRow}>
          <Text style={S.muted}>Daily Rate</Text>
          <Text style={S.price}>{money(selected.dailyRate)}</Text>
        </View>
        <View style={S.infoRow}>
          <Text style={S.muted}>Security Deposit</Text>
          <Text style={S.body}>{money(selected.securityDeposit)}</Text>
        </View>

        <Text style={S.section}>Rental Duration</Text>
        <View style={S.durationRow}>
          <TouchableOpacity style={S.durationBtn} onPress={() => setRentalDays(d => Math.max(1, d - 1))}>
            <Text style={S.durationBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={S.durationNum}>{rentalDays} day{rentalDays > 1 ? 's' : ''}</Text>
          <TouchableOpacity style={S.durationBtn} onPress={() => setRentalDays(d => Math.min(30, d + 1))}>
            <Text style={S.durationBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <Text style={[S.muted, { textAlign: 'center', marginBottom: 8 }]}>
          Estimated rent: {money(selected.dailyRate * rentalDays)}
        </Text>

        <Text style={S.section}>Specifications</Text>
        {selected.specifications.map(s => (
          <View style={S.spec} key={s.id}>
            <Text style={S.muted}>{s.name}</Text>
            <Text style={S.body}>{s.value}</Text>
          </View>
        ))}

        <TouchableOpacity style={S.primary} onPress={addToCart}>
          <Text style={S.primaryText}>Check availability & rent</Text>
        </TouchableOpacity>
      </>
    );

    // CART
    if (screen === 'cart') return (
      cart.length === 0 ? (
        <View style={S.empty}>
          <Text style={{ fontSize: 52 }}>🛒</Text>
          <Text style={S.pageTitle}>Your cart is empty</Text>
          <Text style={S.muted}>Add a tool to get started.</Text>
          <TouchableOpacity style={[S.primary, { marginTop: 24 }]} onPress={() => nav('home')}>
            <Text style={S.primaryText}>Explore Tools</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text style={S.section}>Your rental cart</Text>
          {cart.map(item => (
            <View key={item.tool.id} style={S.cartCard}>
              <View style={S.card}>
                <View style={S.toolThumb}><Text style={{ fontSize: 32 }}>🛠️</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={S.cardTitle} numberOfLines={2}>{item.tool.name}</Text>
                  <Text style={S.muted}>{item.tool.shopName}</Text>
                  <Text style={S.price}>{money(item.tool.dailyRate)} / day</Text>
                </View>
              </View>
              <View style={S.cartControls}>
                <Text style={S.body}>Duration: {item.days} day{item.days > 1 ? 's' : ''}</Text>
                <TouchableOpacity onPress={() => removeFromCart(item.tool.id)}>
                  <Text style={S.danger}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <TouchableOpacity style={S.primary} onPress={() => nav('checkout')}>
            <Text style={S.primaryText}>Proceed to checkout</Text>
          </TouchableOpacity>
        </>
      )
    );

    // CHECKOUT
    if (screen === 'checkout') {
      const delivery = 59;
      const rent = cart.reduce((s, i) => s + i.tool.dailyRate * i.days, 0);
      const deposit = cart.reduce((s, i) => s + i.tool.securityDeposit, 0);
      const total = rent + deposit + delivery;
      return (
        <>
          <Text style={S.section}>Delivery address</Text>
          <View style={S.row}>
            <Text style={S.cardTitle}>🏠 Home</Text>
            <Text style={S.muted}>A-402, Sunshine Residency, Katraj, Pune 411046</Text>
          </View>

          <Text style={S.section}>Items</Text>
          {cart.map(item => (
            <View style={S.infoRow} key={item.tool.id}>
              <Text style={S.body} numberOfLines={1}>{item.tool.name} ({item.days}d)</Text>
              <Text style={S.body}>{money(item.tool.dailyRate * item.days)}</Text>
            </View>
          ))}

          <Text style={S.section}>Payment summary</Text>
          <View style={S.infoRow}><Text style={S.body}>Rental amount</Text><Text style={S.body}>{money(rent)}</Text></View>
          <View style={S.infoRow}><Text style={S.body}>Security deposit</Text><Text style={S.body}>{money(deposit)}</Text></View>
          <View style={S.infoRow}><Text style={S.body}>Delivery charge</Text><Text style={S.body}>{money(delivery)}</Text></View>
          <View style={[S.infoRow, { borderTopWidth: 1, borderTopColor: C.border, marginTop: 8, paddingTop: 12 }]}>
            <Text style={[S.cardTitle, { fontSize: 18 }]}>Total</Text>
            <Text style={S.price}>{money(total)}</Text>
          </View>

          <View style={S.row}>
            <Text style={S.cardTitle}>UPI ·••••@upi</Text>
            <Text style={S.muted}>Secure payment</Text>
          </View>

          {checkoutError && (
            <View style={S.errorBanner}>
              <Text style={S.errorText}>{checkoutError}</Text>
            </View>
          )}

          {supabaseConfigured && !isAuthenticated ? (
            <TouchableOpacity style={S.primary} onPress={() => nav('login')}>
              <Text style={S.primaryText}>Sign in to complete checkout</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={S.primary}
              disabled={checkoutLoading}
              onPress={async () => {
                setCheckoutError(null);
                setCheckoutLoading(true);
                const firstItem = cart[0];
                const res = await createBookingRecord({
                  userId: user?.id ?? 'demo-user',
                  propertyId: firstItem?.tool.id ?? 'tool-1',
                  itemTitle: firstItem?.tool.name ?? 'Rental Order',
                  days: firstItem?.days ?? rentalDays,
                  totalAmount: total,
                  depositAmount: deposit,
                });
                setCheckoutLoading(false);
                if (!res.ok) {
                  setCheckoutError(res.error ?? 'Failed to submit booking.');
                  return;
                }
                setCart([]);
                nav('tracking');
              }}
            >
              {checkoutLoading ? (
                <ActivityIndicator color={C.white} />
              ) : (
                <Text style={S.primaryText}>Pay {money(total)} securely</Text>
              )}
            </TouchableOpacity>
          )}
        </>
      );
    }

    // ORDER TRACKING
    if (screen === 'tracking') return (
      <>
        <View style={S.successBox}>
          <Text style={{ fontSize: 40 }}>✅</Text>
          <Text style={[S.pageTitle, { marginTop: 12, textAlign: 'center' }]}>Your rental is confirmed!</Text>
          <Text style={[S.muted, { textAlign: 'center' }]}>Order #SR-2026-001339</Text>
        </View>
        {['Order placed', 'Shop accepted', 'Preparing tool', 'Out for delivery'].map((step, i) => (
          <View style={S.timeline} key={step}>
            <Text style={{ fontSize: 20, color: C.success }}>{i === 0 ? '✓' : '○'}</Text>
            <View style={{ marginLeft: 12 }}>
              <Text style={S.cardTitle}>{step}</Text>
              <Text style={S.muted}>{i === 0 ? 'Completed' : 'Pending'}</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity style={S.primary} onPress={() => nav('receipt')}>
          <Text style={S.primaryText}>View receipt</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.secondary} onPress={() => nav('home')}>
          <Text style={S.secondaryText}>Continue exploring</Text>
        </TouchableOpacity>
      </>
    );

    // RECEIPT
    if (screen === 'receipt') return (
      <>
        <View style={S.successBox}>
          <Text style={S.pageTitle}>Payment receipt</Text>
          <Text style={S.muted}>Receipt #SR-2026-001339 · Paid via UPI</Text>
        </View>
        {[['Rental amount', '₹2,400'], ['Delivery', '₹59'], ['Security deposit', '₹1,500'], ['Total paid', '₹3,959']].map(([l, v]) => (
          <View style={S.infoRow} key={l}>
            <Text style={S.body}>{l}</Text>
            <Text style={S.cardTitle}>{v}</Text>
          </View>
        ))}
        <TouchableOpacity style={S.primary} onPress={() => nav('home')}>
          <Text style={S.primaryText}>Back to Home</Text>
        </TouchableOpacity>
      </>
    );

    // SERVICES
    if (screen === 'services') return (
      <>
        <Text style={S.pageTitle}>Book a home service</Text>
        <Text style={[S.muted, { marginBottom: 16 }]}>Verified professionals for your home</Text>
        {SERVICES.map(srv => (
          <TouchableOpacity
            key={srv.id}
            style={S.row}
            activeOpacity={0.7}
            onPress={() => { setSelectedService(srv); nav('provider'); }}
          >
            <Text style={{ fontSize: 36, marginRight: 14 }}>{srv.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={S.cardTitle}>{srv.category} — {srv.name}</Text>
              <Text style={S.muted}>⭐ {srv.rating} · {srv.jobs} jobs{srv.verified ? ' · ✓ Verified' : ''}</Text>
              <Text style={S.muted}>From {money(srv.price)} · {srv.availability}</Text>
            </View>
            <Text style={S.muted}>›</Text>
          </TouchableOpacity>
        ))}
      </>
    );

    // SERVICE PROVIDER DETAIL
    if (screen === 'provider' && selectedService) return (
      <>
        <View style={S.profileHeader}>
          <Text style={{ fontSize: 56 }}>{selectedService.icon}</Text>
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={S.pageTitle}>{selectedService.name}</Text>
            <Text style={S.muted}>
              ⭐ {selectedService.rating} · {selectedService.jobs} jobs{selectedService.verified ? ' · ✓ Verified' : ''}
            </Text>
          </View>
        </View>
        <Text style={[S.body, { marginVertical: 12 }]}>{selectedService.description}</Text>
        <View style={S.infoRow}>
          <Text style={S.muted}>Starting Price</Text>
          <Text style={S.price}>{money(selectedService.price)}</Text>
        </View>
        <View style={S.infoRow}>
          <Text style={S.muted}>Availability</Text>
          <Text style={S.body}>{selectedService.availability}</Text>
        </View>
        <TouchableOpacity style={S.primary} onPress={() => nav('booking')}>
          <Text style={S.primaryText}>Book this provider</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.secondary} onPress={goBack}>
          <Text style={S.secondaryText}>Go back</Text>
        </TouchableOpacity>
      </>
    );

    // SERVICE BOOKING
    if (screen === 'booking' && selectedService) return (
      <>
        <Text style={S.pageTitle}>Booking details</Text>
        <Text style={S.section}>Provider</Text>
        <View style={S.row}>
          <Text style={{ fontSize: 28 }}>{selectedService.icon}</Text>
          <View style={{ marginLeft: 12 }}>
            <Text style={S.cardTitle}>{selectedService.name}</Text>
            <Text style={S.muted}>{selectedService.category}</Text>
          </View>
        </View>
        <Text style={S.section}>Service date</Text>
        <View style={S.row}>
          <Text style={S.cardTitle}>{selectedService.availability}</Text>
          <Text style={S.muted}>From {money(selectedService.price)}</Text>
        </View>
        <Text style={S.section}>Service address</Text>
        <View style={S.row}>
          <Text style={S.cardTitle}>🏠 Home</Text>
          <Text style={S.muted}>A-402, Sunshine Residency, Katraj, Pune</Text>
        </View>
        <TouchableOpacity style={S.primary} onPress={() => Alert.alert(
          'Booking Confirmed!',
          `${selectedService.name} has been booked. You will receive a confirmation shortly.`,
          [{ text: 'OK', onPress: () => nav('home') }]
        )}>
          <Text style={S.primaryText}>Confirm booking</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.secondary} onPress={goBack}>
          <Text style={S.secondaryText}>Go back</Text>
        </TouchableOpacity>
      </>
    );

    // PROFILE
    if (screen === 'profile') return (
      <>
        <View style={S.profileHeader}>
          <View style={S.avatar}><Text style={{ fontSize: 36 }}>👤</Text></View>
          <View style={{ marginLeft: 16 }}>
            <Text style={S.pageTitle}>{isAuthenticated && user ? user.fullName : 'Guest User'}</Text>
            <Text style={S.muted}>{isAuthenticated && user ? user.email : 'Not signed in (Demo Mode)'}</Text>
            {user?.phone ? <Text style={S.muted}>{user.phone}</Text> : null}
          </View>
        </View>

        <Text style={S.section}>My Rentals</Text>
        {[{ label: 'Active Rentals', route: 'active', icon: '📦' }, { label: 'Past Orders', route: 'past', icon: '🕐' }].map(x => (
          <TouchableOpacity key={x.route} style={S.row} onPress={() => nav(x.route as Screen)} activeOpacity={0.7}>
            <Text style={{ fontSize: 22, marginRight: 12 }}>{x.icon}</Text>
            <Text style={[S.cardTitle, { flex: 1 }]}>{x.label}</Text>
            <Text style={S.muted}>›</Text>
          </TouchableOpacity>
        ))}

        <Text style={S.section}>Account</Text>
        {[
          { label: 'Notifications', route: 'notifications', icon: '🔔' },
          { label: 'Settings', route: 'settings', icon: '⚙️' },
          { label: 'Help & Support', route: 'support', icon: '💬' },
        ].map(x => (
          <TouchableOpacity key={x.route} style={S.row} onPress={() => nav(x.route as Screen)} activeOpacity={0.7}>
            <Text style={{ fontSize: 22, marginRight: 12 }}>{x.icon}</Text>
            <Text style={[S.cardTitle, { flex: 1 }]}>{x.label}</Text>
            <Text style={S.muted}>›</Text>
          </TouchableOpacity>
        ))}

        {isAuthenticated ? (
          <TouchableOpacity
            style={[S.secondary, { marginTop: 8 }]}
            onPress={() => {
              if (Platform.OS === 'web') {
                logout().then(() => nav('login'));
              } else {
                Alert.alert('Log Out', 'Are you sure you want to log out?', [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Log Out', style: 'destructive', onPress: () => logout().then(() => nav('login')) },
                ]);
              }
            }}
          >
            <Text style={[S.secondaryText, { color: '#EF4444' }]}>Log Out</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[S.primary, { marginTop: 8 }]} onPress={() => nav('login')}>
            <Text style={S.primaryText}>Sign In / Create Account</Text>
          </TouchableOpacity>
        )}
      </>
    );

    // ACTIVE RENTALS
    if (screen === 'active') return (
      <>
        <Text style={S.pageTitle}>Active Rentals</Text>
        {ACTIVE_ORDERS.map(o => (
          <View key={o.id} style={S.orderCard}>
            <Text style={{ fontSize: 32 }}>🛠️</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={S.cardTitle} numberOfLines={1}>{o.toolName}</Text>
              <Text style={[S.muted, { color: C.success }]}>{o.status}</Text>
              <Text style={S.price}>{money(o.totalAmount)}</Text>
            </View>
            <TouchableOpacity onPress={() => nav('return')}>
              <Text style={[S.muted, { color: C.violet }]}>Return ›</Text>
            </TouchableOpacity>
          </View>
        ))}
        {ACTIVE_ORDERS.length === 0 && <View style={S.empty}><Text style={S.muted}>No active rentals.</Text></View>}
      </>
    );

    // PAST ORDERS
    if (screen === 'past') return (
      <>
        <Text style={S.pageTitle}>Past Orders</Text>
        {PAST_ORDERS.map(o => (
          <View key={o.id} style={S.orderCard}>
            <Text style={{ fontSize: 32 }}>📦</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={S.cardTitle} numberOfLines={1}>{o.toolName}</Text>
              <Text style={S.muted}>Returned: {o.returnDate ?? 'N/A'}</Text>
              <Text style={S.price}>{money(o.totalAmount)}</Text>
            </View>
          </View>
        ))}
      </>
    );

    // NOTIFICATIONS
    if (screen === 'notifications') return (
      <>
        <Text style={S.pageTitle}>Notifications</Text>
        {[
          { icon: '✅', text: 'Your DEWALT Drill rental has been accepted.', time: 'Today 10:15 AM' },
          { icon: '🚚', text: 'Your tool is out for delivery.', time: 'Today 9:00 AM' },
          { icon: '🔔', text: 'Previous rental has been completed.', time: 'Yesterday' },
        ].map((n, i) => (
          <TouchableOpacity key={i} style={S.row} activeOpacity={0.7}>
            <Text style={{ fontSize: 28, marginRight: 12 }}>{n.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={S.body}>{n.text}</Text>
              <Text style={S.muted}>{n.time}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </>
    );

    // SETTINGS
    if (screen === 'settings') return (
      <>
        <Text style={S.section}>Account Settings</Text>
        {['Edit Profile', 'Payment Methods', 'Saved Addresses'].map(item => (
          <TouchableOpacity key={item} style={S.row} onPress={() => Alert.alert(item, `${item} settings coming soon.`)} activeOpacity={0.7}>
            <Text style={[S.cardTitle, { flex: 1 }]}>{item}</Text>
            <Text style={S.muted}>›</Text>
          </TouchableOpacity>
        ))}
        <Text style={S.section}>App Preferences</Text>
        {['Notification Preferences', 'Privacy Settings'].map(item => (
          <TouchableOpacity key={item} style={S.row} onPress={() => Alert.alert(item, `${item} coming soon.`)} activeOpacity={0.7}>
            <Text style={[S.cardTitle, { flex: 1 }]}>{item}</Text>
            <Text style={S.muted}>›</Text>
          </TouchableOpacity>
        ))}
      </>
    );

    // SUPPORT
    if (screen === 'support') return (
      <>
        <Text style={S.pageTitle}>Help & Support</Text>
        <TextInput
          style={S.textArea}
          placeholder="Describe your issue…"
          placeholderTextColor={C.textTert}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
        <TouchableOpacity style={S.primary} onPress={() => Alert.alert('Ticket Created', 'Our team will get back to you within 24 hours.', [{ text: 'OK', onPress: goBack }])}>
          <Text style={S.primaryText}>Submit request</Text>
        </TouchableOpacity>
        <Text style={S.section}>FAQs</Text>
        {['Where is my order?', 'How do I return a tool?', 'Payment & refunds'].map(q => (
          <TouchableOpacity key={q} style={S.row} onPress={() => Alert.alert('FAQ', 'This is a sample answer for demo purposes.')} activeOpacity={0.7}>
            <Text style={[S.cardTitle, { flex: 1 }]}>{q}</Text>
            <Text style={S.muted}>›</Text>
          </TouchableOpacity>
        ))}
      </>
    );

    // RETURN
    if (screen === 'return') return (
      <>
        <Text style={S.pageTitle}>Schedule your return</Text>
        <Text style={S.body}>Choose a pickup window. We'll inspect the tool and issue your receipt after pickup.</Text>
        <View style={S.row}>
          <Text style={S.cardTitle}>Tomorrow · 10:00 AM – 1:00 PM</Text>
          <Text style={S.muted}>Home pickup</Text>
        </View>
        <TouchableOpacity style={S.primary} onPress={() => Alert.alert('Return Requested', 'Pickup has been scheduled.', [{ text: 'OK', onPress: goBack }])}>
          <Text style={S.primaryText}>Request return pickup</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.secondary} onPress={() => nav('damage')}>
          <Text style={S.secondaryText}>Report damage instead</Text>
        </TouchableOpacity>
      </>
    );

    // DAMAGE
    if (screen === 'damage') return (
      <>
        <Text style={S.pageTitle}>Report Damage</Text>
        <Text style={S.body}>Please describe the damage and, if possible, attach evidence photos.</Text>
        <TextInput style={S.textArea} placeholder="Describe the damage…" placeholderTextColor={C.textTert} multiline textAlignVertical="top" />
        <TouchableOpacity style={S.row} onPress={() => Alert.alert('Camera', 'Attach photo functionality coming soon.')}>
          <Text style={[S.cardTitle, { color: C.violet }]}>＋ Add evidence photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={S.primary} onPress={() => Alert.alert('Report Submitted', 'Our team will review your report.', [{ text: 'OK', onPress: goBack }])}>
          <Text style={S.primaryText}>Submit damage report</Text>
        </TouchableOpacity>
      </>
    );

    // LOGIN
    if (screen === 'login') return (
      <>
        <Text style={S.pageTitle}>
          {authMode === 'login' ? 'Welcome back' : authMode === 'register' ? 'Create account' : 'Reset password'}
        </Text>
        <Text style={[S.muted, { marginBottom: 16 }]}>
          {authMode === 'login'
            ? 'Log in to continue renting tools'
            : authMode === 'register'
              ? 'Sign up with your email and password'
              : 'Enter your email to receive a reset link'}
        </Text>

        {!supabaseConfigured && (
          <View style={S.noticeBanner}>
            <Text style={S.noticeText}>
              Supabase credentials are not configured in .env. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to enable live auth.
            </Text>
          </View>
        )}

        {authError && (
          <View style={S.errorBanner}>
            <Text style={S.errorText}>{authError}</Text>
          </View>
        )}

        {authInfo && (
          <View style={S.successBox}>
            <Text style={{ color: C.midnight, fontWeight: '600', textAlign: 'center' }}>{authInfo}</Text>
          </View>
        )}

        {authMode === 'register' && (
          <TextInput
            style={S.inputSingle}
            value={authFullName}
            onChangeText={setAuthFullName}
            placeholder="Full name"
            placeholderTextColor={C.textTert}
            accessibilityLabel="Full name"
          />
        )}

        <TextInput
          style={S.inputSingle}
          value={authEmail}
          onChangeText={setAuthEmail}
          placeholder="Email address"
          placeholderTextColor={C.textTert}
          keyboardType="email-address"
          autoCapitalize="none"
          accessibilityLabel="Email address"
        />

        {authMode !== 'forgot' && (
          <TextInput
            style={S.inputSingle}
            value={authPassword}
            onChangeText={setAuthPassword}
            placeholder="Password (min 6 characters)"
            placeholderTextColor={C.textTert}
            secureTextEntry
            accessibilityLabel="Password"
          />
        )}

        <TouchableOpacity
          style={S.primary}
          disabled={authLoading}
          onPress={async () => {
            clearMessages();
            if (authMode === 'login') {
              const ok = await login(authEmail, authPassword);
              if (ok) nav('home');
            } else if (authMode === 'register') {
              const ok = await register(authEmail, authPassword, authFullName);
              if (ok && useAuthStore.getState().isAuthenticated) nav('home');
            } else {
              await forgotPassword(authEmail);
            }
          }}
        >
          {authLoading ? (
            <ActivityIndicator color={C.white} />
          ) : (
            <Text style={S.primaryText}>
              {authMode === 'login' ? 'Log in' : authMode === 'register' ? 'Create Account' : 'Send Reset Link'}
            </Text>
          )}
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
          <TouchableOpacity
            onPress={() => {
              clearMessages();
              setAuthMode(authMode === 'register' ? 'login' : 'register');
            }}
          >
            <Text style={{ color: C.violet }}>
              {authMode === 'register' ? 'Already have an account? Log in' : 'New here? Create account'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              clearMessages();
              setAuthMode(authMode === 'forgot' ? 'login' : 'forgot');
            }}
          >
            <Text style={{ color: C.violet }}>
              {authMode === 'forgot' ? 'Back to login' : 'Forgot password?'}
            </Text>
          </TouchableOpacity>
        </View>
      </>
    );

    // FALLBACK
    return (
      <View style={S.empty}>
        <Text style={S.pageTitle}>Screen not found</Text>
        <TouchableOpacity style={S.primary} onPress={() => setHistory(['home'])}>
          <Text style={S.primaryText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    );
  };

  // ── Root render ──
  return (
    <SafeAreaView style={S.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />
      <KeyboardAvoidingView
        style={S.shell}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={S.header}>
          {!isRoot ? (
            <TouchableOpacity onPress={goBack} style={S.headerSide} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} accessibilityRole="button" accessibilityLabel="Go back">
              <Text style={S.backArrow}>‹</Text>
            </TouchableOpacity>
          ) : <View style={S.headerSide} />}

          <Text style={S.headerTitle} numberOfLines={1}>{headerTitle()}</Text>

          <TouchableOpacity onPress={() => nav('cart')} style={S.headerSide} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }} accessibilityRole="button" accessibilityLabel="Open cart">
            <Text style={S.cartIcon}>🛒{cart.length > 0 ? ` ${cart.length}` : ''}</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView contentContainerStyle={S.content} keyboardShouldPersistTaps="handled">
          {renderContent()}
        </ScrollView>

        {/* Bottom tab bar */}
        {showBottom && (
          <View style={S.bottomBar}>
            {([
              ['home', 'Home', '⌂'],
              ['search', 'Search', '⌕'],
              ['services', 'Services', '✦'],
              ['profile', 'Profile', '◉'],
            ] as [Screen, string, string][]).map(([key, label, icon]) => {
              const active = screen === key ||
                (key === 'profile' && ['active', 'past', 'notifications', 'settings', 'support'].includes(screen));
              return (
                <TouchableOpacity key={key} onPress={() => nav(key)} style={S.tab} activeOpacity={0.7} accessibilityRole="tab" accessibilityLabel={label}>
                  <Text style={[S.tabIcon, active && S.tabActive]}>{icon}</Text>
                  <Text style={[S.tabLabel, active && S.tabActive]}>{label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  shell: { flex: 1, width: '100%', maxWidth: 720, alignSelf: 'center', backgroundColor: C.bg },
  noticeBanner: {
    backgroundColor: C.surface, padding: 12, borderRadius: 10, marginBottom: 14,
    borderWidth: 1, borderColor: C.borderLight,
  },
  noticeText: { fontSize: 13, color: C.violet, lineHeight: 18 },
  errorBanner: {
    backgroundColor: '#FEF2F2', padding: 12, borderRadius: 10, marginBottom: 14,
    borderWidth: 1, borderColor: '#FECACA', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  errorText: { fontSize: 13, color: '#B91C1C', flex: 1 },
  retryText: { fontSize: 13, fontWeight: '700', color: C.violet, marginLeft: 12 },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    backgroundColor: C.bg,
  },
  headerSide: { width: 44, alignItems: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', color: C.midnight },
  backArrow: { fontSize: 30, color: C.midnight, lineHeight: 30 },
  cartIcon: { fontSize: 15, color: C.violet },
  content: { padding: 20, paddingBottom: 100 },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: Platform.OS === 'ios' ? 80 : 64,
    paddingBottom: Platform.OS === 'ios' ? 16 : 0,
    backgroundColor: C.white,
    borderTopWidth: 1, borderTopColor: C.border,
    flexDirection: 'row',
  },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabIcon: { fontSize: 22, color: C.textTert },
  tabLabel: { fontSize: 11, color: C.textTert, marginTop: 2 },
  tabActive: { color: C.violet },

  greeting: { fontSize: 15, color: C.textSec, marginTop: 4 },
  pageTitle: { fontSize: 24, fontWeight: '800', color: C.midnight, marginVertical: 8 },
  section: { fontSize: 17, fontWeight: '700', color: C.midnight, marginTop: 24, marginBottom: 10 },
  body: { fontSize: 15, color: C.textSec, lineHeight: 22 },
  muted: { fontSize: 13, color: C.textTert },
  price: { fontSize: 17, fontWeight: '800', color: C.violet, marginTop: 6 },
  danger: { fontSize: 14, color: '#EF4444', fontWeight: '600' },

  searchFake: {
    backgroundColor: C.bgAlt, borderRadius: 12, padding: 14,
    marginVertical: 12, borderWidth: 1, borderColor: C.border,
  },
  searchBox: {
    backgroundColor: C.bgAlt, borderRadius: 12, padding: 14,
    marginVertical: 12, borderWidth: 1, borderColor: C.border,
    color: C.midnight, fontSize: 15,
  },

  banner: { backgroundColor: C.midnight, borderRadius: 16, padding: 20, marginVertical: 8 },
  bannerTitle: { color: C.white, fontSize: 20, fontWeight: '800' },
  bannerSub: { color: '#D1D5DB', marginVertical: 6, fontSize: 14 },
  bannerLink: { color: '#C4B5FD', fontWeight: '700' },

  card: {
    flexDirection: 'row', gap: 12, padding: 14,
    borderRadius: 14, backgroundColor: C.white,
    borderWidth: 1, borderColor: C.borderLight, marginBottom: 12,
  },
  toolThumb: {
    width: 78, height: 78, borderRadius: 10,
    backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center',
  },
  cardTitle: { fontSize: 15, fontWeight: '700', color: C.midnight },

  hero: {
    height: 200, borderRadius: 16, backgroundColor: C.surface,
    alignItems: 'center', justifyContent: 'center', marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.borderLight,
  },
  spec: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.borderLight,
  },
  durationRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 12, gap: 20 },
  durationBtn: {
    width: 44, height: 44, borderRadius: 8, borderWidth: 1, borderColor: C.border,
    alignItems: 'center', justifyContent: 'center', backgroundColor: C.white,
  },
  durationBtnText: { fontSize: 22, fontWeight: '700', color: C.midnight },
  durationNum: { fontSize: 22, fontWeight: '800', color: C.midnight, minWidth: 60, textAlign: 'center' },

  primary: { backgroundColor: C.violet, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  primaryText: { color: C.white, fontWeight: '800', fontSize: 16 },
  secondary: { borderWidth: 1.5, borderColor: C.violet, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 12 },
  secondaryText: { color: C.violet, fontWeight: '700', fontSize: 15 },

  row: {
    padding: 14, borderRadius: 12, backgroundColor: C.bgAlt,
    marginBottom: 10, flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: C.borderLight,
  },
  orderCard: {
    padding: 14, borderRadius: 12, backgroundColor: C.white,
    marginBottom: 12, flexDirection: 'row', alignItems: 'center',
    borderWidth: 1, borderColor: C.borderLight,
  },
  cartCard: { marginBottom: 12 },
  cartControls: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingHorizontal: 14, marginTop: -8, paddingBottom: 8,
  },

  successBox: {
    backgroundColor: C.successBg, padding: 24, borderRadius: 16,
    alignItems: 'center', marginBottom: 20,
  },
  timeline: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 20 },

  inputSingle: {
    borderWidth: 1, borderColor: C.border, borderRadius: 10, padding: 14,
    marginBottom: 12, fontSize: 15, color: C.midnight,
  },
  textArea: {
    minHeight: 100, borderWidth: 1, borderColor: C.border, borderRadius: 10,
    padding: 14, marginBottom: 12, fontSize: 15, color: C.midnight,
  },

  empty: { alignItems: 'center', paddingVertical: 60 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16 },
  avatar: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: C.surface,
    alignItems: 'center', justifyContent: 'center',
  },
});
