import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { useNavigate } from 'react-router-dom';
import type { MeResponse, UserData } from './types/auth';

const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

export interface MainContextValue {
  backendURL: string;
  user: UserData | null;
  setUser: Dispatch<SetStateAction<UserData | null>>;
  loading: boolean;
  error: string | null;
  setError: Dispatch<SetStateAction<string | null>>;
  isSubmitting: boolean;
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
  checkUser: (options?: { redirectOnSuccess?: boolean }) => Promise<UserData | null>;
}

export const Context = createContext<MainContextValue | undefined>(undefined);

export function ContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

  const checkUser = useCallback(
    async ({ redirectOnSuccess = false }: { redirectOnSuccess?: boolean } = {}) => {
      try {
        const response = await fetch(`${BACKEND_URL}/me`, {
          method: 'GET',
          credentials: 'include',
        });

        if (!response.ok) {
          setUser(null);
          return null;
        }

        const { userData }: MeResponse = await response.json();
        setUser(userData);
        if (redirectOnSuccess) {
          navigate('/');
        }
        return userData;
      } catch (e: unknown) {
        console.log(e instanceof Error ? e.message : 'Failed to check user session');
        setUser(null);
        return null;
      }
    },
    [navigate],
  );

  useEffect(() => {
    let active = true;

    async function init() {
      await checkUser();
      if (active) {
        setLoading(false);
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [checkUser]);

  const value: MainContextValue = {
    backendURL: BACKEND_URL,
    user,
    setUser,
    loading,
    error,
    setError,
    isSubmitting,
    setIsSubmitting,
    checkUser,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useMainContext(): MainContextValue {
  const context = useContext(Context);
  if (!context) {
    throw new Error('useMainContext must be used within a ContextProvider');
  }
  return context;
}
