jest.mock('@/services/supabase', () => ({
  isSupabaseConfigured: () => true,
  supabase: {
    auth: {
      getSession: jest.fn(),
      onAuthStateChange: jest.fn(() => ({
        data: { subscription: { unsubscribe: jest.fn() } },
      })),
      signInWithPassword: jest.fn(),
      signUp: jest.fn(),
      signOut: jest.fn(),
      resetPasswordForEmail: jest.fn(),
      verifyOtp: jest.fn(),
      resend: jest.fn(),
      updateUser: jest.fn(),
    },
  },
}));

import { supabase } from '@/services/supabase';
import { useAuthStore } from '@/stores/authStore';

describe('useAuthStore', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      isLoading: false,
      isAuthenticated: false,
      user: null,
      session: null,
      error: null,
      infoMessage: null,
      initialized: false,
      isConfigured: true,
    });
  });

  test('login validates inputs before calling Supabase', async () => {
    const ok = await useAuthStore.getState().login('bad-email', '123');
    expect(ok).toBe(false);
    expect(useAuthStore.getState().error).toBe('Please enter a valid email address.');
    expect(supabase?.auth.signInWithPassword).not.toHaveBeenCalled();
  });

  test('login updates user and session on Supabase success', async () => {
    const mockUser = {
      id: 'user-123',
      email: 'aditya@example.com',
      user_metadata: { full_name: 'Aditya Bharti' },
      created_at: '2026-01-01T00:00:00Z',
      updated_at: '2026-01-01T00:00:00Z',
    };
    const mockSession = { access_token: 'tok', user: mockUser };

    (supabase?.auth.signInWithPassword as jest.Mock).mockResolvedValueOnce({
      data: { user: mockUser, session: mockSession },
      error: null,
    });

    const ok = await useAuthStore.getState().login('aditya@example.com', 'password123');
    expect(ok).toBe(true);
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user?.fullName).toBe('Aditya Bharti');
    expect(state.error).toBeNull();
  });

  test('login surfaces Supabase error message on failure', async () => {
    (supabase?.auth.signInWithPassword as jest.Mock).mockResolvedValueOnce({
      data: { user: null, session: null },
      error: { message: 'Invalid login credentials' },
    });

    const ok = await useAuthStore.getState().login('aditya@example.com', 'wrongpass');
    expect(ok).toBe(false);
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().error).toBe('Invalid login credentials');
  });

  test('logout clears user and session', async () => {
    (supabase?.auth.signOut as jest.Mock).mockResolvedValueOnce({ error: null });
    useAuthStore.setState({ isAuthenticated: true, user: { id: '1', email: 'a@b.com', fullName: 'A', role: 'user', createdAt: '', updatedAt: '' } });

    await useAuthStore.getState().logout();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().user).toBeNull();
    expect(useAuthStore.getState().session).toBeNull();
  });
});
