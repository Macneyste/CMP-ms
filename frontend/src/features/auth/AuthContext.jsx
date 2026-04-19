import { startTransition, useEffect, useState } from 'react';

import { AuthContext } from './AuthContextObject';
import { authService, extractAuthUser } from './authService';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    authService
      .getSession()
      .then((response) => {
        if (!active) {
          return;
        }

        startTransition(() => {
          setUser(extractAuthUser(response));
          setStatus('authenticated');
          setError(null);
        });
      })
      .catch(() => {
        if (!active) {
          return;
        }

        startTransition(() => {
          setUser(null);
          setStatus('guest');
          setError(null);
        });
      });

    return () => {
      active = false;
    };
  }, []);

  const syncUser = (response) => {
    const nextUser = extractAuthUser(response);

    startTransition(() => {
      setUser(nextUser);
      setStatus(nextUser ? 'authenticated' : 'guest');
      setError(null);
    });

    return nextUser;
  };

  const login = async (payload) => {
    const response = await authService.login(payload);
    return syncUser(response);
  };

  const register = async (payload) => {
    const response = await authService.register(payload);
    return syncUser(response);
  };

  const logout = async () => {
    try {
      await authService.logout();
    } finally {
      startTransition(() => {
        setUser(null);
        setStatus('guest');
        setError(null);
      });
    }
  };

  const reloadSession = async () => {
    setStatus((currentStatus) => (currentStatus === 'loading' ? currentStatus : 'loading'));

    try {
      const response = await authService.getSession();
      return syncUser(response);
    } catch (requestError) {
      startTransition(() => {
        setUser(null);
        setStatus('guest');
        setError(requestError);
      });

      return null;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        status,
        error,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        reloadSession
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
