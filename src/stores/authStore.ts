// Authentication Store using Zustand
import { create } from 'zustand';
import { User, AuthState } from '@/types';

interface AuthStore extends AuthState {
  // Actions
  setUser: (user: User | null) => void;
  setLoading: (isLoading: boolean) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  resendOtp: (email: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>()((set, get) => ({
  // State
  isLoading: false,
  isAuthenticated: false,
  user: null,
  session: null,

  // Actions
  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),

  // Async actions (will be implemented with Supabase)
  login: async (email: string, password: string) => {
    set({ isLoading: true });
    try {
      // This will be implemented with real Supabase calls
      // For now, mock success
      const mockUser: User = {
        id: '1',
        email,
        fullName: 'Test User',
        role: 'user',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      set({ user: mockUser, isAuthenticated: true, isLoading: false });
      return Promise.resolve();
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  register: async (email: string, password: string, fullName: string) => {
    set({ isLoading: true });
    try {
      // Mock registration
      const mockUser: User = {
        id: '2',
        email,
        fullName,
        role: 'user',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      set({ user: mockUser, isAuthenticated: true, isLoading: false });
      return Promise.resolve();
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  verifyOtp: async (email: string, otp: string) => {
    set({ isLoading: true });
    // Mock verification
    set({ isLoading: false });
    return Promise.resolve();
  },

  resendOtp: async (email: string) => {
    set({ isLoading: true });
    // Mock resend
    set({ isLoading: false });
    return Promise.resolve();
  },

  forgotPassword: async (email: string) => {
    set({ isLoading: true });
    // Mock forgot password
    set({ isLoading: false });
    return Promise.resolve();
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      // Clear user session
      set({ user: null, isAuthenticated: false, session: null, isLoading: false });
      return Promise.resolve();
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));