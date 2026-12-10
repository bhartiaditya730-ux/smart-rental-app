import { User } from '@/types';

// Mock user data for authentication
export const MOCK_USER: User = {
  id: 'user-1',
  email: 'aditya@example.com',
  phone: '+91 98765 43210',
  fullName: 'Aditya Bharti',
  profileImage: undefined,
  role: 'user',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const MOCK_USERS = {
  'user-1': {
    ...MOCK_USER,
    email: 'aditya@example.com',
    phone: '+91 98765 43210',
  },
  'user-2': {
    id: 'user-2',
    email: 'test@example.com',
    phone: '+91 98765 43211',
    fullName: 'Test User',
    role: 'user',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
};

// Mock pending OTP store
export const MOCK_OTPStore = {
  'aditya@example.com': { code: '123456', expiresAt: Date.now() + 5 * 60 * 1000 },
  'test@example.com': { code: '654321', expiresAt: Date.now() + 5 * 60 * 1000 },
};

export const MOCK_OTP = {
  code: '123456',
  expiresIn: 300, // 5 minutes in seconds
};