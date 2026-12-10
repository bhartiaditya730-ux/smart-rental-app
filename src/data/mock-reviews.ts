import { Review } from '@/types';

// Mock reviews for tools and shops
export const MOCK_TOOL_REVIEWS: Review[] = [
  {
    id: 'review-tool-1',
    userId: 'user-2',
    reviewableType: 'tool' as const,
    reviewableId: 'tool-1',
    rating: 5,
    comment: 'Excellent drill! Very powerful and lightweight. Battery lasts long. Perfect for my home renovation project.',
    photos: ['https://images.unsplash.com/photo-1581090949615-1bf2f3aa1a14?w=300&q=80'],
    createdAt: '2026-07-15T14:30:00Z',
  },
  {
    id: 'review-tool-2',
    userId: 'user-2',
    reviewableType: 'tool' as const,
    reviewableId: 'tool-3',
    rating: 4,
    comment: 'Good angle grinder, cuts through metal easily. Wish the guard was more adjustable though.',
    photos: [],
    createdAt: '2026-05-22T09:15:00Z',
  },
  {
    id: 'review-tool-3',
    userId: 'user-3',
    reviewableType: 'tool' as const,
    reviewableId: 'tool-7',
    rating: 5,
    comment: 'Perfect pressure washer for cleaning the patio and car. Very easy to setup and use.',
    photos: ['https://images.unsplash.com/photo-1515363360820-3716801f5a38?w=300&q=80'],
    createdAt: '2026-08-01T16:45:00Z',
  },
];

export const MOCK_SHOP_REVIEWS: Review[] = [
  {
    id: 'review-shop-1',
    userId: 'user-2',
    reviewableType: 'shop' as const,
    reviewableId: 'shop-1',
    rating: 5,
    comment: 'Great service and helpful staff. Always have what I need and delivery is prompt.',
    photos: [],
    createdAt: '2026-08-05T10:20:00Z',
  },
  {
    id: 'review-shop-2',
    userId: 'user-3',
    reviewableType: 'shop' as const,
    reviewableId: 'shop-2',
    rating: 4,
    comment: 'Good variety of tools and reasonable rates. Had to wait a bit for delivery but worth it.',
    photos: [],
    createdAt: '2026-07-20T15:30:00Z',
  },
  {
    id: 'review-shop-3',
    userId: 'user-2',
    reviewableType: 'shop' as const,
    reviewableId: 'shop-5',
    rating: 5,
    comment: 'Top quality tools and excellent customer service. The shop owner knows his tools well!',
    photos: [],
    createdAt: '2026-08-10T12:10:00Z',
  },
];

export const MOCK_ALL_REVIEWS = [
  ...MOCK_TOOL_REVIEWS,
  ...MOCK_SHOP_REVIEWS,
];

// Reviews by product
export const REVIEWS_BY_ID: Record<string, Review[]> = {};
MOCK_ALL_REVIEWS.forEach(review => {
  const key = review.reviewableId;
  if (!REVIEWS_BY_ID[key]) {
    REVIEWS_BY_ID[key] = [];
  }
  REVIEWS_BY_ID[key].push(review);
});

// Rating summary calculations
export const calculateAverageRating = (reviews: Review[]): number => {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10; // Round to 1 decimal
};

export const calculateRatingDistribution = (reviews: Review[]): Record<number, number> => {
  const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  reviews.forEach(review => {
    distribution[review.rating] = (distribution[review.rating] || 0) + 1;
  });
  return distribution;
};