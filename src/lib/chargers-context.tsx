// Shares the charger list, the user's location and refresh state across screens.
import * as Location from 'expo-location';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';
import { DEFAULT_COORDS, loadChargers, type Coords, type Source } from './chargers';
import type { Station } from './data';

const REFRESH_MS = 3 * 60 * 1000; // TomTom refreshes availability about every 3 minutes.

type Ctx = {
  stations: Station[];
  source: Source;
  status: 'loading' | 'ready';
  refreshing: boolean;
  error?: string;
  coords: Coords;
  located: boolean; // true when coords are the phone's real position
  updatedAt: number | null;
  refresh: () => Promise<void>;
};

const C = createContext<Ctx | null>(null);

export function ChargersProvider({ children }: { children: ReactNode }) {
  const [stations, setStations] = useState<Station[]>([]);
  const [source, setSource] = useState<Source>('sample');
  const [status, setStatus] = useState<'loading' | 'ready'>('loading');
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [coords, setCoords] = useState<Coords>(DEFAULT_COORDS);
  const [located, setLocated] = useState(false);
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const coordsRef = useRef(coords);
  coordsRef.current = coords;

  const fetchNow = useCallback(async (c: Coords) => {
    setRefreshing(true);
    const r = await loadChargers(c);
    setStations(r.stations);
    setSource(r.source);
    setError(r.error);
    setUpdatedAt(Date.now());
    setStatus('ready');
    setRefreshing(false);
  }, []);

  // Ask for location once, then load. Falls back to Lower Manhattan.
  useEffect(() => {
    let off = false;
    (async () => {
      let c = DEFAULT_COORDS;
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (perm.granted) {
          const p = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
          c = { lat: p.coords.latitude, lon: p.coords.longitude };
          if (!off) setLocated(true);
        }
      } catch { /* keep default */ }
      if (off) return;
      setCoords(c);
      await fetchNow(c);
    })();
    return () => { off = true; };
  }, [fetchNow]);

  // Refresh every 3 minutes while the app is open.
  useEffect(() => {
    const id = setInterval(() => { if (AppState.currentState === 'active') fetchNow(coordsRef.current); }, REFRESH_MS);
    return () => clearInterval(id);
  }, [fetchNow]);

  const refresh = useCallback(() => fetchNow(coordsRef.current), [fetchNow]);
  const value = useMemo(
    () => ({ stations, source, status, refreshing, error, coords, located, updatedAt, refresh }),
    [stations, source, status, refreshing, error, coords, located, updatedAt, refresh],
  );
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useChargers() {
  const v = useContext(C);
  if (!v) throw new Error('useChargers must be used inside ChargersProvider');
  return v;
}
