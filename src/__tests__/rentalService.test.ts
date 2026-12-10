jest.mock('@/services/supabase', () => ({
  isSupabaseConfigured: () => false,
  supabase: null,
}));

import { createBookingRecord, fetchListings, filterListings, RentalListing } from '@/services/rentalService';

const SAMPLE_LISTINGS: RentalListing[] = [
  {
    id: '1',
    name: 'DEWALT 20V Drill',
    description: 'Cordless drill',
    category: 'Drilling Tools',
    shopName: 'Katraj Tool Hub',
    rating: 4.8,
    reviewCount: 42,
    dailyRate: 800,
    securityDeposit: 1500,
    specifications: [],
  },
  {
    id: '2',
    name: 'Karcher Pressure Washer',
    description: 'Compact washer',
    category: 'Cleaning',
    shopName: 'Narhe Tools',
    rating: 4.7,
    reviewCount: 25,
    dailyRate: 600,
    securityDeposit: 1000,
    specifications: [],
  },
];

describe('rentalService', () => {
  test('filterListings filters by query and category', () => {
    expect(filterListings(SAMPLE_LISTINGS, 'dewalt')).toHaveLength(1);
    expect(filterListings(SAMPLE_LISTINGS, 'narhe')).toHaveLength(1);
    expect(filterListings(SAMPLE_LISTINGS, '', 'Cleaning')).toHaveLength(1);
    expect(filterListings(SAMPLE_LISTINGS, 'nonexistent')).toHaveLength(0);
  });

  test('fetchListings falls back to demo listings when Supabase is unconfigured', async () => {
    const res = await fetchListings(SAMPLE_LISTINGS);
    expect(res.isDemo).toBe(true);
    expect(res.data).toHaveLength(2);
  });

  test('createBookingRecord returns demo order number when Supabase is unconfigured', async () => {
    const res = await createBookingRecord({
      userId: 'demo-user',
      propertyId: '1',
      itemTitle: 'DEWALT 20V Drill',
      days: 3,
      totalAmount: 2400,
      depositAmount: 1500,
    });
    expect(res.ok).toBe(true);
    expect(res.isDemo).toBe(true);
    expect(res.orderNumber).toMatch(/^SR-/);
  });
});
