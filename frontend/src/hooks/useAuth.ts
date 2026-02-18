import { useMemo, useState } from 'react';
import { apiRequest } from '../api/client';

interface AuthState {
  token: string | null;
  email: string | null;
}

/**
 * Client-side auth state hook with register/login helpers.
 */
export function useAuth() {
  const [state, setState] = useState<AuthState>({ token: null, email: null });

  const authApi = useMemo(
    () => ({
      async register(email: string, password: string) {
        const data = await apiRequest<{ token: string; user: { email: string } }>(
          '/api/auth/register',
          {
            method: 'POST',
            body: JSON.stringify({ email, password })
          }
        );
        setState({ token: data.token, email: data.user.email });
      },
      async login(email: string, password: string) {
        const data = await apiRequest<{ token: string; user: { email: string } }>('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password })
        });
        setState({ token: data.token, email: data.user.email });
      },
      logout() {
        setState({ token: null, email: null });
      }
    }),
    []
  );

  return { ...state, ...authApi };
}
