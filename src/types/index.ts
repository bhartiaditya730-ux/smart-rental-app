// Smart Rental Application Types

// ==================== USER ====================
export type User = {
  id: string;
  email: string;
  phone?: string;
  fullName: string;
  profileImage?: string;
  role: 'user';
  createdAt: string;
  updatedAt: string;
};

export type UserProfile = {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone?: string;
  profileImage?: string;
  preferredLocations: string;
  createdAt: string;
  updatedAt: string;
};

// ==================== ADDRESS ====================
export type Address = {
  id: string;
  userId: string;
  label: 'home' | 'work' | 'other';
  title: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
  createdAt: string;
};

// ==================== LOCATION ====================
export type ServiceableArea = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  isActive: boolean;
};

export type SelectedLocation = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  fullAddress?: string;
};

// ==================== CATEGORY ====================
export type ToolCategory = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image?: string;
  description?: string;
  isActive: boolean;
  order: number;
};

export type ServiceCategory = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  isActive: boolean;
};

// ==================== SHOP ====================
export type Shop = {
  id: string;
  name: string;
  description?: string;
  address: string;
  latitude: number;
  longitude: number;
  distance?: number;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  isOpen: boolean;
  operatingHours: OperatingHours;
  deliveryAvailable: boolean;
  deliveryCharge: number;
  deliveryRadius: number;
  contactPhone?: string;
  contactEmail?: string;
  policies: ShopPolicies;
  featuredImage?: string;
  createdAt?: string;
};

export type OperatingHours = {
  [day: string]: { open: string; close: string; isClosed?: boolean };
};

export type ShopPolicies = {
  cancellationPolicy: string;
  damagePolicy: string;
  returnPolicy: string;
  minRentalDuration?: number;
  maxRentalDuration?: number;
};

// ==================== TOOL ====================
export type Tool = {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  category: ToolCategory;
  shopId: string;
  shop: Shop;
  images: ToolImage[];
  specifications: Specification[];
  hourlyRate: number;
  dailyRate: number;
  multiDayRate?: number;
  securityDeposit: number;
  rating: number;
  reviewCount: number;
  isActive: boolean;
  minRentalHours: number;
  maxRentalHours: number;
  deliveryAvailable: boolean;
  deliveryCharge: number;
  stockQuantity: number;
};

export type ToolImage = {
  id: string;
  toolId: string;
  url: string;
  altText?: string;
  order: number;
};

export type Specification = {
  id: string;
  name: string;
  value: string;
};

// ==================== TOOL AVAILABILITY ====================
export type AvailabilityStatus = 'available' | 'reserved' | 'rented' | 'maintenance' | 'blocked';

export type ToolAvailability = {
  id: string;
  toolId: string;
  checkDate: string;
  status: AvailabilityStatus;
  blockedPeriods: BlockedPeriod[];
};

export type BlockedPeriod = {
  id: string;
  toolId: string;
  startDate: string;
  endDate: string;
  reason: string;
};

// ==================== RENTAL ====================
export type RentalDuration = {
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
};

export type RentalPricing = {
  rentalPeriod: 'hourly' | 'daily' | 'multi_day';
  hourlyPrice: number;
  dailyPrice: number;
  multiDayPrice?: number;
  durationHours: number;
  durationDays: number;
  rentalAmount: number;
  deliveryCharge: number;
  securityDeposit: number;
  discount: number;
  platformFee: number;
  totalAmount: number;
};

// ==================== ORDER ====================
export type OrderStatus =
  | 'requested'
  | 'accepted'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered'
  | 'active_rental'
  | 'return_pending'
  | 'returned'
  | 'completed'
  | 'cancelled'
  | 'rejected';

export type Order = {
  id: string;
  orderNumber: string;
  userId: string;
  toolId: string;
  tool: Tool;
  shopId: string;
  shop: Shop;
  rentalStartDate: string;
  rentalStartTime: string;
  rentalEndDate: string;
  rentalEndTime: string;
  rentalDuration: RentalDuration;
  deliveryAddress: Address;
  rentalAmount: number;
  deliveryCharge: number;
  securityDeposit: number;
  discount: number;
  platformFee: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  statusHistory: OrderStatusHistory[];
  createdAt: string;
  updatedAt: string;
  expectedDeliveryDate?: string;
  expectedReturnDate?: string;
  actualDeliveryDate?: string;
  actualReturnDate?: string;
  lateCharges?: number;
  damageCharges?: number;
};

export type OrderStatusHistory = {
  id: string;
  orderId: string;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedBy: string;
};

// ==================== PAYMENT ====================
export type PaymentMethod = 'upi' | 'card' | 'cod' | 'net_banking' | 'wallet';

export type PaymentStatus = 'pending' | 'processing' | 'success' | 'failed' | 'cancelled' | 'refunded';

export type Payment = {
  id: string;
  orderId: string;
  userId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  paymentGateway?: string;
  paidAt?: string;
  createdAt: string;
};

// ==================== CART ====================
export type CartItem = {
  id: string;
  toolId: string;
  tool: Tool;
  quantity: number;
  rentalStartDate: string;
  rentalStartTime: string;
  rentalEndDate: string;
  rentalEndTime: string;
  specialInstructions?: string;
};

// ==================== RETURN ====================
export type ReturnStatus = 'pending' | 'requested' | 'pickup_scheduled' | 'picked_up' | 'inspected' | 'completed' | 'late';

export type Return = {
  id: string;
  orderId: string;
  userId: string;
  requestedAt: string;
  scheduledPickupDate?: string;
  actualPickupDate?: string;
  returnedAt?: string;
  returnStatus: ReturnStatus;
  lateCharges?: number;
  notes?: string;
};

// ==================== DAMAGE CLAIM ====================
export type DamageClaimStatus = 'pending' | 'reviewed' | 'disputed' | 'resolved' | 'accepted';

export type DamageClaim = {
  id: string;
  orderId: string;
  userId: string;
  shopId: string;
  description: string;
  evidencePhotos: string[];
  estimatedDamageAmount: number;
  finalDamageAmount?: number;
  status: DamageClaimStatus;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  depositAdjustment?: number;
  userResponse?: string;
  reviewNotes?: string;
};

// ==================== REVIEW ====================
export type ReviewableType = 'tool' | 'shop' | 'service_provider';

export type Review = {
  id: string;
  userId: string;
  reviewableType: ReviewableType;
  reviewableId: string;
  rating: number;
  comment?: string;
  photos?: string[];
  createdAt: string;
};

// ==================== RECEIPT ====================
export type Receipt = {
  id: string;
  orderId: string;
  userId: string;
  receiptNumber: string;
  items: ReceiptItem[];
  subtotal: number;
  deliveryCharge: number;
  securityDeposit: number;
  discount: number;
  platformFee: number;
  damageCharges?: number;
  lateCharges?: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentDate?: string;
  orderStatus: OrderStatus;
  issuedAt: string;
};

export type ReceiptItem = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
};

// ==================== NOTIFICATION ====================
export type NotificationType =
  | 'order_placed'
  | 'order_accepted'
  | 'order_rejected'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered'
  | 'payment_received'
  | 'return_reminder'
  | 'damage_claim'
  | 'refund'
  | 'promotion'
  | 'rental_start_reminder'
  | 'rental_end_reminder';

export type Notification = {
  id: string;
  userId: string;
  title: string;
  description: string;
  type: NotificationType;
  relatedId?: string;
  isRead: boolean;
  createdAt: string;
};

// ==================== SERVICES ====================
export type ServiceProvider = {
  id: string;
  name: string;
  category: ServiceCategory;
  categoryId: string;
  description: string;
  experience: number;
  area: string;
  latitude: number;
  longitude: number;
  rating: number;
  reviewCount: number;
  workingHours: OperatingHours;
  contactPhone?: string;
  contactEmail?: string;
  indicativeCharges?: ServiceCharges;
  isAvailable: boolean;
  profileImage?: string;
  serviceArea: string;
  verified: boolean;
};

export type ServiceCharges = {
  minCharge?: number;
  hourlyRate?: number;
  fullDayRate?: number;
  note?: string;
};

export type ServiceBookingStatus = 'requested' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled';

export type ServiceBooking = {
  id: string;
  userId: string;
  providerId: string;
  provider: ServiceProvider;
  categoryId: string;
  serviceDate: string;
  serviceTime: string;
  address: Address;
  notes?: string;
  status: ServiceBookingStatus;
  charges: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
};

// ==================== SUPPORT ====================
export type SupportTicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export type SupportTicket = {
  id: string;
  userId: string;
  subject: string;
  description: string;
  category: string;
  status: SupportTicketStatus;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
  responses?: SupportResponse[];
};

export type SupportResponse = {
  id: string;
  ticketId: string;
  message: string;
  from: 'user' | 'support_agent';
  createdAt: string;
};

// ==================== CONTEXT TYPES ====================
export type BookingContext = {
  tool: Tool;
  rentalDuration: RentalDuration;
  pricing: RentalPricing;
  selectedAddress: Address;
  deliveryInstructions?: string;
};

export type AuthState = {
  isLoading: boolean;
  isAuthenticated: boolean;
  user: User | null;
  session: any | null;
  error?: string | null;
};
