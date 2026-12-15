// Sample data carried over from the prototype. Used as the fallback when no live charger key is set (see chargers.ts).
import { I } from './icons';

export type Plug = 'CCS' | 'NACS' | 'CHAdeMO' | 'J1772' | 'Other';

export type Station = {
  id: string;
  name: string;
  dist: string;
  stalls: string;
  fit: string;
  icon: string;
  price: string;
  type: string;
  blurb: string;
  tips: { user: string; text: string }[];
  // Live fields (sample stations fill these in too so the map has something to draw).
  lat?: number;
  lon?: number;
  distMi?: number;
  address?: string;
  maxKw?: number;
  plugs?: Plug[];
  total?: number | null;
  available?: number | null; // null = availability unknown
  source?: 'tomtom' | 'ocm' | 'sample';
  updatedAt?: number;
};

export const STATIONS: Station[] = [
  {
    id: 'wf', lat: 40.7253, lon: -73.9930, maxKw: 7, plugs: ['J1772', 'NACS'], total: 4, available: 3, source: 'sample', address: '95 E Houston St', name: 'Whole Foods — Bowery', dist: '0.3 mi', stalls: '3 open', fit: 'In your errand window', icon: I.cart,
    price: '$0.42/kWh', type: 'Level 2 · 4 stalls', blurb: 'Charging here fits neatly into a grocery run.',
    tips: [
      { user: 'Priya M.', text: 'Stalls fill up fast on weekends, go before 10am.' },
      { user: 'Marcus T.', text: 'Stall 4 is closest to the entrance, easy in and out.' },
    ],
  },
  {
    id: 'tg', lat: 40.7344, lon: -73.9902, maxKw: 7, plugs: ['J1772'], total: 6, available: 1, source: 'sample', address: '112 W 14th St', name: 'Target — 14th St', dist: '0.6 mi', stalls: '1 open', fit: 'Good for a 45 min run', icon: I.cart,
    price: '$0.39/kWh', type: 'Level 2 · 6 stalls', blurb: 'Enough time for a full shopping trip while you charge.',
    tips: [
      { user: 'Dana K.', text: 'Garage level P2, follow the green signs.' },
      { user: 'Leo R.', text: 'Quietest on weekday mornings.' },
    ],
  },
  {
    id: 'cc', lat: 40.7192, lon: -74.0003, maxKw: 150, plugs: ['CCS', 'NACS'], total: 8, available: 5, source: 'sample', address: 'Canal St', name: 'Corner Coffee Fast-Chg', dist: '0.8 mi', stalls: '5 open', fit: 'Quick top-up, 20 min', icon: I.coffee,
    price: '$0.51/kWh', type: 'DC Fast · 8 stalls', blurb: 'Grab a coffee and you are back on the road.',
    tips: [
      { user: 'Sam W.', text: 'Fast chargers are reliable, coffee is great.' },
      { user: 'Ana P.', text: 'Show the perk in the app for 15% off.' },
    ],
  },
];

export const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const ERRANDS = [
  { id: 'grocery', label: 'Grocery', icon: I.cart },
  { id: 'coffee', label: 'Coffee', icon: I.coffee },
  { id: 'park', label: 'Park', icon: I.tree },
  { id: 'gym', label: 'Gym', icon: I.gym },
];

export const MODELS = ['Model Y', 'Ioniq 5', 'Mach-E', 'EV9', 'ID.4', 'Rivian R1S'];
export const YEARS = ['2026', '2025', '2024', '2023'];

export const PERKS = [
  { id: 'cc', name: 'Corner Coffee', offer: '15% off any drink while you charge', icon: I.coffee },
  { id: 'wf', name: 'Whole Foods', offer: '$5 off orders over $50', icon: I.cart },
  { id: 'rp', name: 'Riverside Park Cafe', offer: 'Free pastry with any coffee', icon: I.tree },
];

export const FEATURES = [
  'Smart errand suggestions', 'Recurring routine builder', 'Full savings dashboard',
  'Charge-complete alerts', 'Partner perks and discounts', 'Trip planner',
];

export const SAVINGS: [string, number][] = [['Apr', 62], ['May', 88], ['Jun', 74], ['Jul', 103], ['Aug', 96], ['Sep', 118]];

export const RECEIPT: [string, string][] = [
  ['Energy added', '38.2 kWh'], ['Session time', '34 min'], ['Rate', '$0.42/kWh'], ['Total cost', '$16.04'],
];
