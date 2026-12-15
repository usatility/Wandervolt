// Charger data: TomTom (live stall availability) -> Open Charge Map (locations only) -> sample data.
// Keys come from .env (EXPO_PUBLIC_TOMTOM_KEY, EXPO_PUBLIC_OCM_KEY). With no key the app shows sample data.
import { I } from './icons';
import { STATIONS, type Plug, type Station } from './data';

export type Coords = { lat: number; lon: number };
export type Source = 'tomtom' | 'ocm' | 'sample';

// Lower Manhattan, used when location permission is off.
export const DEFAULT_COORDS: Coords = { lat: 40.7127, lon: -74.0134 };

const TOMTOM_KEY = process.env.EXPO_PUBLIC_TOMTOM_KEY ?? '';
const OCM_KEY = process.env.EXPO_PUBLIC_OCM_KEY ?? '';
export const hasLiveKey = !!(TOMTOM_KEY || OCM_KEY);

/** Plugs each car can use. Adapters are not counted. Edit as the car list grows. */
const CAR_PLUGS: Record<string, Plug[]> = {
  'Model Y': ['NACS', 'J1772'],
  'Rivian R1S': ['NACS', 'CCS', 'J1772'],
};
export const plugsFor = (model: string): Plug[] => CAR_PLUGS[model] ?? ['CCS', 'J1772'];

const miles = (a: Coords, b: Coords) => {
  const R = 3958.8, rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const fmtMi = (m: number) => (m < 0.1 ? '<0.1 mi' : `${m.toFixed(1)} mi`);

async function getJson(url: string, ms = 10000): Promise<any> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctl.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

const plugFromTomTom = (t: string): Plug =>
  /CCS/i.test(t) ? 'CCS' : /Tesla/i.test(t) ? 'NACS' : /Chademo/i.test(t) ? 'CHAdeMO' : /Type1$/i.test(t) || /Type1/i.test(t) ? 'J1772' : 'Other';
const plugFromOcm = (t: string): Plug =>
  /CCS|combo/i.test(t) ? 'CCS' : /NACS|Tesla/i.test(t) ? 'NACS' : /CHAdeMO/i.test(t) ? 'CHAdeMO' : /J1772|Type 1/i.test(t) ? 'J1772' : 'Other';

type Base = {
  id: string; name: string; address: string; lat: number; lon: number; distMi: number;
  maxKw: number; plugs: Plug[]; total: number | null; available: number | null; price: string; source: Source;
};

/** Turns raw data into the Station shape the screens already use. */
function toStation(b: Base): Station {
  const fast = b.maxKw >= 50;
  const known = b.available !== null && b.total !== null;
  const stalls = known ? `${b.available} of ${b.total} open` : b.total ? `${b.total} stalls` : 'Availability unknown';
  return {
    ...b,
    dist: fmtMi(b.distMi),
    stalls,
    icon: fast ? I.zap : I.battery,
    type: `${fast ? 'DC Fast' : 'Level 2'}${b.total ? ` · ${b.total} stalls` : ''}${b.maxKw ? ` · up to ${Math.round(b.maxKw)} kW` : ''}`,
    fit: fast ? 'Quick top-up, about 20 to 30 min' : 'Good for a 1 to 2 hour stop',
    blurb: fast
      ? 'Fast enough to add a lot of range while you grab a coffee.'
      : 'Slower charging that fits a longer stop, like groceries or a meal.',
    tips: [],
    updatedAt: Date.now(),
  };
}

async function fromTomTom(c: Coords, radiusMi: number): Promise<Station[]> {
  const radius = Math.round(radiusMi * 1609);
  const q = `key=${TOMTOM_KEY}&lat=${c.lat}&lon=${c.lon}&radius=${radius}&categorySet=7309&limit=25&countrySet=US`;
  const data = await getJson(`https://api.tomtom.com/search/2/categorySearch/electric%20vehicle%20station.json?${q}`);
  const results: any[] = data.results ?? [];

  const bases: Base[] = results.map((r) => {
    const conns: any[] = r.chargingPark?.connectors ?? [];
    const pos = { lat: r.position.lat, lon: r.position.lon };
    return {
      id: r.id, name: r.poi?.name ?? 'Charging station', address: r.address?.freeformAddress ?? '',
      lat: pos.lat, lon: pos.lon,
      distMi: typeof r.dist === 'number' ? r.dist / 1609.34 : miles(c, pos),
      maxKw: Math.max(0, ...conns.map((x) => x.ratedPowerKW ?? 0)),
      plugs: [...new Set(conns.map((x) => plugFromTomTom(x.connectorType ?? '')))] as Plug[],
      total: conns.length || null, available: null, price: 'Price not listed', source: 'tomtom' as const,
      _avail: r.dataSources?.chargingAvailability?.id as string | undefined,
    } as Base & { _avail?: string };
  });

  // Live availability for the nearest 12 (keeps API use low).
  await Promise.all(bases.slice(0, 12).map(async (b: Base & { _avail?: string }) => {
    if (!b._avail) return;
    try {
      const a = await getJson(`https://api.tomtom.com/search/2/chargingAvailability.json?key=${TOMTOM_KEY}&chargingAvailability=${b._avail}`);
      let total = 0, free = 0;
      for (const k of a.connectors ?? []) {
        total += k.total ?? 0;
        free += k.availability?.current?.available ?? 0;
      }
      if (total > 0) { b.total = total; b.available = free; }
    } catch { /* leave availability unknown for this station */ }
  }));
  return bases.map(toStation);
}

async function fromOcm(c: Coords, radiusMi: number): Promise<Station[]> {
  const q = `output=json&latitude=${c.lat}&longitude=${c.lon}&distance=${radiusMi}&distanceunit=Miles&maxresults=40&compact=false&verbose=false&countrycode=US&key=${OCM_KEY}`;
  const data: any[] = await getJson(`https://api.openchargemap.io/v3/poi?${q}`);
  return data
    .filter((p) => p.StatusType?.IsOperational !== false)
    .map((p) => {
      const a = p.AddressInfo ?? {};
      const conns: any[] = p.Connections ?? [];
      const pos = { lat: a.Latitude, lon: a.Longitude };
      return toStation({
        id: `ocm-${p.ID}`, name: a.Title ?? 'Charging station',
        address: [a.AddressLine1, a.Town].filter(Boolean).join(', '),
        lat: pos.lat, lon: pos.lon, distMi: typeof a.Distance === 'number' ? a.Distance : miles(c, pos),
        maxKw: Math.max(0, ...conns.map((x) => x.PowerKW ?? 0)),
        plugs: [...new Set(conns.map((x) => plugFromOcm(x.ConnectionType?.Title ?? '')))] as Plug[],
        total: p.NumberOfPoints ?? (conns.reduce((n, x) => n + (x.Quantity ?? 1), 0) || null),
        available: null, price: p.UsageCost || 'Price not listed', source: 'ocm',
      });
    });
}

function sample(c: Coords): Station[] {
  return STATIONS.map((s) => ({ ...s, distMi: miles(c, { lat: s.lat!, lon: s.lon! }), updatedAt: Date.now() }));
}

export async function loadChargers(c: Coords, radiusMi = 5): Promise<{ stations: Station[]; source: Source; error?: string }> {
  let error: string | undefined;
  if (TOMTOM_KEY) {
    try {
      const stations = await fromTomTom(c, radiusMi);
      if (stations.length) return { stations: stations.sort((a, b) => a.distMi! - b.distMi!), source: 'tomtom' };
    } catch (e: any) { error = `TomTom: ${e?.message ?? e}`; }
  }
  if (OCM_KEY) {
    try {
      const stations = await fromOcm(c, radiusMi);
      if (stations.length) return { stations: stations.sort((a, b) => a.distMi! - b.distMi!), source: 'ocm', error };
    } catch (e: any) { error = `${error ? error + ' · ' : ''}Open Charge Map: ${e?.message ?? e}`; }
  }
  return { stations: sample(c), source: 'sample', error };
}
