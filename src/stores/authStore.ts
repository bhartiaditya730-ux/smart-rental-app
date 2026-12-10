import { create } from 'zustand';
import type { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/services/supabase';
import { User, AuthState } from '@/types';
import { validateEmail, validateFullName, validateOtp, validatePassword } from '@/utils/validation';

export interface AuthStore extends Omit<AuthState, 'session'> {
  session: Session | null;
  initialized: boolean;
  isConfigured: boolean;
  infoMessage: string | null;
  setUser: (user: User | null) => void;
  setLoading: (isLoading: boolean) => void;
  setAuthenticated: (isAuthenticated: boolean) => void;
  initializeAuth: () => Promise<() => void>;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, fullName: string) => Promise<boolean>;
  verifyOtp: (email: string, otp: string) => Promise<boolean>;
  resendOtp: (email: string) => Promise<boolean>;
  forgotPassword: (email: string) => Promise<boolean>;
  updatePassword: (newPassword: string) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
  clearMessages: () => void;
}

function mapSupabaseUser(supaUser: SupabaseUser): User {
  const metadata = (supaUser.user_metadata ?? {}) as Record<string, unknown>;
  const fullName =
    typeof metadata.full_name === 'string' && metadata.full_name.trim().length > 0
      ? metadata.full_name
      : supaUser.email?.split('@')[0] ?? 'User';

  return {
    id: supaUser.id,
    email: supaUser.email ?? '',
    phone: supaUser.phone ?? undefined,
    fullName,
    profileImage: typeof metadata.avatar_url === 'string' ? metadata.avatar_url : undefined,
    role: 'user',
    createdAt: supaUser.created_at ?? new Date().toISOString(),
    updatedAt: supaUser.updated_at ?? new Date().toISOString(),
  };
}

function formatAuthError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String((error as { message: unknown }).message);
  }
  return 'An unexpected authentication error occurred.';
}

export const useAuthStore = create<AuthStore>()((set) => ({
  isLoading: false,
  isAuthenticated: false,
  user: null,
  session: null,
  error: null,
  infoMessage: null,
  initialized: false,
  isConfigured: isSupabaseConfigured(),

  setUser: (user) => set({ user }),
  setLoading: (isLoading) => set({ isLoading }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  clearError: () => set({ error: null }),
  clearMessages: () => set({ error: null, infoMessage: null }),

  initializeAuth: async () => {
    if (!supabase) {
      set({ initialized: true, isConfigured: false, isLoading: false });
      return () => {};
    }

    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        set({
          initialized: true,
          isLoading: false,
          error: formatAuthError(error),
        });
      } else {
        const session = data.session ?? null;
        set({
          initialized: true,
          isLoading: false,
          session,
          user: session?.user ? mapSupabaseUser(session.user) : null,
          isAuthenticated: Boolean(session?.user),
        });
      }
    } catch (error) {
      set({
        initialized: true,
        isLoading: false,
        error: formatAuthError(error),
      });
    }

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      set({
        session: session ?? null,
        user: session?.user ? mapSupabaseUser(session.user) : null,
        isAuthenticated: Boolean(session?.user),
      });
    });

    return () => {
      subscription.subscription.unsubscribe();
    };
  },

  login: async (email: string, password: string) => {
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      set({ error: emailCheck.error ?? 'Invalid email.' });
      return false;
    }
    const passwordCheck = validatePassword(password);
    if (!passwordCheck.valid) {
      set({ error: passwordCheck.error ?? 'Invalid password.' });
      return false;
    }
    if (!supabase) {
      set({
        error: 'Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to .env.',
      });
      return false;
    }

    set({ isLoading: true, error: null, infoMessage: null });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        set({ isLoading: false, error: formatAuthError(error) });
        return false;
      }

      const session = data.session ?? null;
      const user = data.user ? mapSupabaseUser(data.user) : null;
      set({
        user,
        session,
        isAuthenticated: Boolean(session && user),
        isLoading: false,
        error: null,
      });
      return true;
    } catch (error) {
      set({ isLoading: false, error: formatAuthError(error) });
      return false;
    }
  },

  register: async (email: string, password: string, fullName: string) => {
    const nameCheck = validateFullName(fullName);
    if (!nameCheck.valid) {
      set({ error: nameCheck.error ?? 'Invalid full name.' });
      return false;
    }
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      set({ error: emailCheck.error ?? 'Invalid email.' });
      return false;
    }
    const passwordCheck = validatePassword(password);
    if (!passwordCheck.valid) {
      set({ error: passwordCheck.error ?? 'Invalid password.' });
      return false;
    }
    if (!supabase) {
      set({
        error: 'Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to .env.',
      });
      return false;
    }

    set({ isLoading: true, error: null, infoMessage: null });
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (error) {
        set({ isLoading: false, error: formatAuthError(error) });
        return false;
      }

      const session = data.session ?? null;
      const user = data.user ? mapSupabaseUser(data.user) : null;

      set({
        user: session ? user : null,
        session,
        isAuthenticated: Boolean(session && user),
        isLoading: false,
        infoMessage: session
          ? 'Account created and signed in.'
          : 'Account created. Please check your email to verify your address before signing in.',
      });
      return true;
    } catch (error) {
      set({ isLoading: false, error: formatAuthError(error) });
      return false;
    }
  },

  verifyOtp: async (email: string, otp: string) => {
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      set({ error: emailCheck.error ?? 'Invalid email.' });
      return false;
    }
    const otpCheck = validateOtp(otp);
    if (!otpCheck.valid) {
      set({ error: otpCheck.error ?? 'Invalid verification code.' });
      return false;
    }
    if (!supabase) {
      set({ error: 'Supabase is not configured.' });
      return false;
    }

    set({ isLoading: true, error: null, infoMessage: null });
    try {
      const { data, error } = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: otp.trim(),
        type: 'signup',
      });

      if (error) {
        set({ isLoading: false, error: formatAuthError(error) });
        return false;
      }

      const session = data.session ?? null;
      const user = data.user ? mapSupabaseUser(data.user) : null;
      set({
        user,
        session,
        isAuthenticated: Boolean(session && user),
        isLoading: false,
        infoMessage: 'Email verified successfully.',
      });
      return true;
    } catch (error) {
      set({ isLoading: false, error: formatAuthError(error) });
      return false;
    }
  },

  resendOtp: async (email: string) => {
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      set({ error: emailCheck.error ?? 'Invalid email.' });
      return false;
    }
    if (!supabase) {
      set({ error: 'Supabase is not configured.' });
      return false;
    }

    set({ isLoading: true, error: null, infoMessage: null });
    try {
      const { error } = await supabase.auth.resend({
        type: 'signup',
        email: email.trim(),
      });
      if (error) {
        set({ isLoading: false, error: formatAuthError(error) });
        return false;
      }
      set({ isLoading: false, infoMessage: 'Verification code resent. Check your inbox.' });
      return true;
    } catch (error) {
      set({ isLoading: false, error: formatAuthError(error) });
      return false;
    }
  },

  forgotPassword: async (email: string) => {
    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      set({ error: emailCheck.error ?? 'Invalid email.' });
      return false;
    }
    if (!supabase) {
      set({
        error: 'Supabase is not configured. Add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to .env.',
      });
      return false;
    }

    set({ isLoading: true, error: null, infoMessage: null });
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
      if (error) {
        set({ isLoading: false, error: formatAuthError(error) });
        return false;
      }
      set({
        isLoading: false,
        infoMessage: 'Password reset link sent. Please check your email inbox.',
      });
      return true;
    } catch (error) {
      set({ isLoading: false, error: formatAuthError(error) });
      return false;
    }
  },

  updatePassword: async (newPassword: string) => {
    const passwordCheck = validatePassword(newPassword);
    if (!passwordCheck.valid) {
      set({ error: passwordCheck.error ?? 'Invalid password.' });
      return false;
    }
    if (!supabase) {
      set({ error: 'Supabase is not configured.' });
      return false;
    }

    set({ isLoading: true, error: null, infoMessage: null });
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        set({ isLoading: false, error: formatAuthError(error) });
        return false;
      }
      set({ isLoading: false, infoMessage: 'Password updated successfully.' });
      return true;
    } catch (error) {
      set({ isLoading: false, error: formatAuthError(error) });
      return false;
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null, infoMessage: null });
    try {
      if (supabase) {
        const { error } = await supabase.auth.signOut();
        if (error) {
          set({ isLoading: false, error: formatAuthError(error) });
          return;
        }
      }
      set({
        user: null,
        session: null,
        isAuthenticated: false,
        isLoading: false,
        infoMessage: 'Signed out successfully.',
      });
    } catch (error) {
      set({ isLoading: false, error: formatAuthError(error) });
    }
  },
}));
