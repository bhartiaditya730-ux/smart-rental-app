import { Order, OrderStatus, OrderStatusHistory, Address, Tool, Shop } from '@/types';
import { MOCK_TOOLS } from './mock-tools';
import { MOCK_SHOPS } from './mock-shops';
import { MOCK_ADDRESSES } from './mock-addresses';

// Helper to create status history
const createStatusHistory = (orderId: string, statuses: OrderStatus[]): OrderStatusHistory[] => {
  const baseTime = Date.now() - 86400000 * 5; // 5 days ago
  return statuses.map((status, index) => ({
    id: `status-${orderId}-${index}`,
    orderId,
    status,
    notes: getStatusNotes(status),
    createdAt: new Date(baseTime + index * 86400000).toISOString(),
    updatedBy: index === 0 ? 'system' : 'shop',
  }));
};

const getStatusNotes = (status: OrderStatus): string => {
  switch (status) {
    case 'requested':
      return 'Order placed successfully';
    case 'accepted':
      return 'Shop accepted the order';
    case 'preparing':
      return 'Tool is being prepared for pickup/delivery';
    case 'out_for_delivery':
      return 'Out for delivery to your address';
    case 'delivered':
      return 'Delivered to your address';
    case 'active_rental':
      return 'Rental period has started';
    case 'return_pending':
      return 'Return requested by user';
    case 'returned':
      return 'Tool returned to shop';
    case 'completed':
      return 'Order completed successfully';
    case 'cancelled':
      return 'Order cancelled by user';
    case 'rejected':
      return 'Order rejected by shop';
    default:
      return '';
  }
};

// Mock orders
export const MOCK_ORDERS: Order[] = [
  {
    id: 'order-1',
    orderNumber: 'SR-2026-001247',
    userId: 'user-1',
    toolId: 'tool-1',
    tool: MOCK_TOOLS.find(t => t.id === 'tool-1')!,
    shopId: 'shop-1',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-1')!,
    rentalStartDate: '2026-08-20',
    rentalStartTime: '10:00',
    rentalEndDate: '2026-08-22',
    rentalEndTime: '18:00',
    rentalDuration: {
      startDate: '2026-08-20',
      startTime: '10:00',
      endDate: '2026-08-22',
      endTime: '18:00',
    },
    deliveryAddress: MOCK_ADDRESSES[0],
    rentalAmount: 1600,
    deliveryCharge: 49,
    securityDeposit: 1500,
    discount: 0,
    platformFee: 49,
    totalAmount: 3198,
    paymentMethod: 'upi',
    paymentStatus: 'success',
    orderStatus: 'active_rental',
    statusHistory: createStatusHistory('order-1', [
      'requested',
      'accepted',
      'preparing',
      'out_for_delivery',
      'delivered',
      'active_rental',
    ]),
    createdAt: '2026-08-18T14:30:00Z',
    updatedAt: '2026-08-20T10:00:00Z',
    expectedDeliveryDate: '2026-08-20',
    actualDeliveryDate: '2026-08-20T10:15:00Z',
    expectedReturnDate: '2026-08-22T18:00:00Z',
  },
  {
    id: 'order-2',
    orderNumber: 'SR-2026-001156',
    userId: 'user-1',
    toolId: 'tool-3',
    tool: MOCK_TOOLS.find(t => t.id === 'tool-3')!,
    shopId: 'shop-1',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-1')!,
    rentalStartDate: '2026-08-10',
    rentalStartTime: '09:00',
    rentalEndDate: '2026-08-12',
    rentalEndTime: '17:00',
    rentalDuration: {
      startDate: '2026-08-10',
      startTime: '09:00',
      endDate: '2026-08-12',
      endTime: '17:00',
    },
    deliveryAddress: MOCK_ADDRESSES[0],
    rentalAmount: 1100,
    deliveryCharge: 49,
    securityDeposit: 800,
    discount: 100,
    platformFee: 49,
    totalAmount: 1898,
    paymentMethod: 'cod',
    paymentStatus: 'success',
    orderStatus: 'completed',
    statusHistory: createStatusHistory('order-2', [
      'requested',
      'accepted',
      'preparing',
      'out_for_delivery',
      'delivered',
      'active_rental',
      'return_pending',
      'returned',
      'completed',
    ]),
    createdAt: '2026-08-08T11:20:00Z',
    updatedAt: '2026-08-12T17:30:00Z',
    expectedDeliveryDate: '2026-08-10',
    actualDeliveryDate: '2026-08-10T09:30:00Z',
    expectedReturnDate: '2026-08-12T17:00:00Z',
    actualReturnDate: '2026-08-12T17:30:00Z',
  },
  {
    id: 'order-3',
    orderNumber: 'SR-2026-001089',
    userId: 'user-1',
    toolId: 'tool-7',
    tool: MOCK_TOOLS.find(t => t.id === 'tool-7')!,
    shopId: 'shop-1',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-1')!,
    rentalStartDate: '2026-07-28',
    rentalStartTime: '14:00',
    rentalEndDate: '2026-07-29',
    rentalEndTime: '14:00',
    rentalDuration: {
      startDate: '2026-07-28',
      startTime: '14:00',
      endDate: '2026-07-29',
      endTime: '14:00',
    },
    deliveryAddress: MOCK_ADDRESSES[1],
    rentalAmount: 400,
    deliveryCharge: 49,
    securityDeposit: 500,
    discount: 50,
    platformFee: 49,
    totalAmount: 948,
    paymentMethod: 'card',
    paymentStatus: 'success',
    orderStatus: 'completed',
    statusHistory: createStatusHistory('order-3', [
      'requested',
      'accepted',
      'preparing',
      'out_for_delivery',
      'delivered',
      'active_rental',
      'return_pending',
      'returned',
      'completed',
    ]),
    createdAt: '2026-07-26T16:45:00Z',
    updatedAt: '2026-07-29T14:30:00Z',
    expectedDeliveryDate: '2026-07-28',
    actualDeliveryDate: '2026-07-28T14:15:00Z',
    expectedReturnDate: '2026-07-29T14:00:00Z',
    actualReturnDate: '2026-07-29T14:30:00Z',
  },
  {
    id: 'order-4',
    orderNumber: 'SR-2026-001332',
    userId: 'user-1',
    toolId: 'tool-5',
    tool: MOCK_TOOLS.find(t => t.id === 'tool-5')!,
    shopId: 'shop-4',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-4')!,
    rentalStartDate: '2026-08-25',
    rentalStartTime: '11:00',
    rentalEndDate: '2026-08-27',
    rentalEndTime: '19:00',
    rentalDuration: {
      startDate: '2026-08-25',
      startTime: '11:00',
      endDate: '2026-08-27',
      endTime: '19:00',
    },
    deliveryAddress: MOCK_ADDRESSES[0],
    rentalAmount: 1800,
    deliveryCharge: 59,
    securityDeposit: 1000,
    discount: 200,
    platformFee: 49,
    totalAmount: 2708,
    paymentMethod: 'upi',
    paymentStatus: 'pending',
    orderStatus: 'requested',
    statusHistory: createStatusHistory('order-4', ['requested']),
    createdAt: '2026-08-23T09:15:00Z',
    updatedAt: '2026-08-23T09:15:00Z',
    expectedDeliveryDate: '2026-08-25',
  },
];

// Order lookup by ID
export const ORDER_BY_ID: Record<string, Order> = {};
MOCK_ORDERS.forEach(order => {
  ORDER_BY_ID[order.id] = order;
  ORDER_BY_ID[order.orderNumber] = order;
});

// Orders by user
export const ORDERS_BY_USER: Record<string, Order[]> = {};
MOCK_ORDERS.forEach(order => {
  if (!ORDERS_BY_USER[order.userId]) {
    ORDERS_BY_USER[order.userId] = [];
  }
  ORDERS_BY_USER[order.userId].push(order);
});

// Active orders (not completed/cancelled/rejected)
export const ACTIVE_ORDERS = MOCK_ORDERS.filter(
  o => !['completed', 'cancelled', 'rejected'].includes(o.orderStatus)
);

// Past orders
export const PAST_ORDERS = MOCK_ORDERS.filter(
  o => ['completed', 'cancelled', 'rejected'].includes(o.orderStatus)
);