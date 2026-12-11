# Altillium

EV charging lifestyle app — charge your car while you run your errands.
Built with [Expo](https://expo.dev) (React Native) so it runs on iPhone and Android from one codebase.

## Run it

```bash
npm install
npx expo start
```

Then scan the QR code with the **Expo Go** app on your phone, or press `w` to open it in a browser.

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/` | Screens. Each file is a screen (Expo Router). |
| `src/app/onboarding/` | Sign-up: phone, code, name, car |
| `src/app/(tabs)/` | Main tabs: Map, Calendar, Charging, Profile |
| `src/components/ui.tsx` | Shared building blocks (cards, buttons, headers) |
| `src/lib/theme.ts` | Colors, gradients and fonts |
| `src/lib/data.ts` | Sample data (stations, perks, etc.) |
| `src/lib/store.tsx` | App state (in memory for now) |

## Status

Ported from the clickable prototype. Everything still uses sample data. Next up:

- [ ] Firebase phone-number sign-in (replaces the fake code screen)
- [ ] Save user, car, routines and history to Firebase
- [ ] Real map with nearby chargers (NREL / Open Charge Map)
- [ ] Charge-complete push notifications
- [ ] Membership through Apple / Google in-app purchases
- [ ] Partner features ("Start charging", live stall counts, perks) need business agreements first
