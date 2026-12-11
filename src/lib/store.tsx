// App-wide state. In-memory for now; Firebase will back this later.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

export type Routine = { time: string; title: string; days: string; icon: string };

type State = {
  signedIn: boolean;
  phone: string;
  name: string;
  model: string;
  year: string;
  from: string;
  to: string;
  routines: Routine[];
  toggles: { push: boolean; tips: boolean; offers: boolean };
  plan: 'monthly' | 'annual';
  member: boolean;
  redeemed: Record<string, boolean>;
  readNotifs: boolean;
};

const initial: State = {
  signedIn: false,
  phone: '',
  name: '',
  model: '',
  year: '',
  from: 'Home — Brooklyn',
  to: 'Hudson Valley, NY',
  routines: [],
  toggles: { push: true, tips: true, offers: false },
  plan: 'annual',
  member: false,
  redeemed: {},
  readNotifs: false,
};

type Store = State & {
  set: (patch: Partial<State>) => void;
  toast: string;
  flash: (msg: string) => void;
  logout: () => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [toast, setToast] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const set = useCallback((patch: Partial<State>) => setState((s) => ({ ...s, ...patch })), []);
  const flash = useCallback((msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2200);
  }, []);
  const logout = useCallback(() => setState(initial), []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo(() => ({ ...state, set, toast, flash, logout }), [state, set, toast, flash, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside StoreProvider');
  return s;
}

export const displayName = (name: string) => name.trim() || 'Jordan';
