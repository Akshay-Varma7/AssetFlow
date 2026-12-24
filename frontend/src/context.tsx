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

//useCallback vs useEffect(chache-memoization) || and useRef - ?
//unknown/any are types and undefined/null is a value 
const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

export interface MainContextValue {//its own contract for properties
  backendURL: string;
  user: UserData | null;
  //SetStateAction<UserData | null> => UserData | null | ((prev: UserData | null) => UserData | null)
  setUser: Dispatch<SetStateAction<UserData | null>>;//type Dispatch<A> = (value: A) => void;->dispatch action to react to update state
  //telling React to schedule/update state. You're not asking the setter to return the updated state.- setter always give void
  loading: boolean;
  error: string | null;
  setError: Dispatch<SetStateAction<string | null>>;
  isSubmitting: boolean;
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
  checkUser: (options?: { redirectOnSuccess?: boolean }) => Promise<UserData | null>;//options -> in actuall thats there itself destructure***
}

export const Context = createContext<MainContextValue | undefined>(undefined);//generics that take union type

//await unwraps the promise and returns the value
export function ContextProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);//type for user
  const [loading, setLoading] = useState<boolean>(true);//
  const [error, setError] = useState<string | null>(null);//
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);//
  const navigate = useNavigate();


  //options.redirectOnSuccess is null or undefined → result is false (the fallback on the right).
  //options.redirectOnSuccess is false/true → result is false/true too, but that's the actual value, not the fallback.
  const checkUser = useCallback(//1sr defn return promise<UserData | null>
    //that is memoized(reference stored) and will only change if dependencies change here no so only initial render
    
    //={} is not type but runtime default of that value if no argument
    async ({ redirectOnSuccess = false }: { redirectOnSuccess?: boolean } = {}) => {//promise has that returned by this function
      //({ key = false }) means give the property key a default value of false when destructuring the object.
      //default key-value vs default parameter ->default is in runtime (The default is applied only when the value passed is undefined)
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
