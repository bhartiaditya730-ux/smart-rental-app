import { supabase } from '@/services/supabase';

export type ListingSpec = { id: string; name: string; value: string };

export type RentalListing = {
  id: string;
  name: string;
  description: string;
  category: string;
  shopName: string;
  rating: number;
  reviewCount: number;
  dailyRate: number;
  securityDeposit: number;
  specifications: ListingSpec[];
  imageUrl?: string;
};

export type RentalOrderSummary = {
  id: string;
  orderNumber: string;
  toolName: string;
  status: string;
  totalAmount: number;
  returnDate?: string;
};

export type ServiceItem = {
  id: string;
  category: string;
  name: string;
  rating: number;
  jobs: number;
  verified: boolean;
  price: number;
  description: string;
  icon: string;
  availability: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
};

export type FetchResult<T> = {
  data: T[];
  isDemo: boolean;
  error?: string;
};

export function filterListings(listings: RentalListing[], query: string, category?: string): RentalListing[] {
  const q = query.trim().toLowerCase();
  const cat = category?.trim().toLowerCase();
  return listings.filter((item) => {
    const matchesCategory = !cat || cat === 'all' || item.category.toLowerCase() === cat;
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.shopName.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export async function fetchListings(demoListings: RentalListing[]): Promise<FetchResult<RentalListing>> {
  if (!supabase) {
    return { data: demoListings, isDemo: true };
  }

  try {
    const { data, error } = await supabase
      .from('properties')
      .select('id, title, description, category, shop_name, rating, review_count, daily_rate, security_deposit, specifications')
      .eq('is_available', true)
      .order('created_at', { ascending: false });

    if (error || !data) {
      return {
        data: demoListings,
        isDemo: true,
        error: error?.message ?? 'Unable to fetch listings from Supabase.',
      };
    }

    const mapped: RentalListing[] = data.map((row) => ({
      id: String(row.id),
      name: String(row.title),
      description: String(row.description ?? ''),
      category: String(row.category ?? 'General'),
      shopName: String(row.shop_name ?? 'Verified Partner'),
      rating: Number(row.rating ?? 4.5),
      reviewCount: Number(row.review_count ?? 0),
      dailyRate: Number(row.daily_rate ?? 0),
      securityDeposit: Number(row.security_deposit ?? 0),
      specifications: Array.isArray(row.specifications) ? (row.specifications as ListingSpec[]) : [],
    }));

    return { data: mapped.length > 0 ? mapped : demoListings, isDemo: mapped.length === 0 };
  } catch (error) {
    return {
      data: demoListings,
      isDemo: true,
      error: error instanceof Error ? error.message : 'Failed to load listings.',
    };
  }
}

export async function fetchUserBookings(
  userId: string | undefined,
  demoOrders: RentalOrderSummary[]
): Promise<FetchResult<RentalOrderSummary>> {
  if (!supabase || !userId) {
    return { data: demoOrders, isDemo: true };
  }

  try {
    const { data, error } = await supabase
      .from('bookings')
      .select('id, order_number, item_title, status, total_amount, end_date')
      .eq('renter_id', userId)
      .order('created_at', { ascending: false });

    if (error || !data) {
      return {
        data: demoOrders,
        isDemo: true,
        error: error?.message ?? 'Unable to fetch bookings.',
      };
    }

    const mapped: RentalOrderSummary[] = data.map((row) => ({
      id: String(row.id),
      orderNumber: String(row.order_number ?? row.id),
      toolName: String(row.item_title ?? 'Rental Item'),
      status: String(row.status ?? 'Confirmed'),
      totalAmount: Number(row.total_amount ?? 0),
      returnDate: row.end_date ? String(row.end_date) : undefined,
    }));

    return { data: mapped, isDemo: false };
  } catch (error) {
    return {
      data: demoOrders,
      isDemo: true,
      error: error instanceof Error ? error.message : 'Failed to load bookings.',
    };
  }
}

export async function createBookingRecord(params: {
  userId: string;
  propertyId: string;
  itemTitle: string;
  days: number;
  totalAmount: number;
  depositAmount: number;
}): Promise<{ ok: boolean; isDemo: boolean; orderNumber: string; error?: string }> {
  const orderNumber = `SR-${Date.now().toString().slice(-6)}`;
  if (!supabase) {
    return { ok: true, isDemo: true, orderNumber };
  }

  try {
    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + params.days * 86400000);

    const { error } = await supabase.from('bookings').insert({
      property_id: params.propertyId,
      renter_id: params.userId,
      order_number: orderNumber,
      item_title: params.itemTitle,
      status: 'confirmed',
      start_date: startDate.toISOString().slice(0, 10),
      end_date: endDate.toISOString().slice(0, 10),
      total_amount: params.totalAmount,
      deposit_amount: params.depositAmount,
    });

    if (error) {
      return { ok: false, isDemo: false, orderNumber, error: error.message };
    }
    return { ok: true, isDemo: false, orderNumber };
  } catch (error) {
    return {
      ok: false,
      isDemo: false,
      orderNumber,
      error: error instanceof Error ? error.message : 'Failed to create booking.',
    };
  }
}
