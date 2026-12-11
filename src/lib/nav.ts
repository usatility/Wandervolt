import { router, type Href } from 'expo-router';

type Tab = '/map' | '/calendar' | '/charging' | '/profile';

/** Close any pushed screens and switch to a tab, optionally opening a screen on top. */
export function goTab(tab: Tab, then?: Href) {
  if (router.canDismiss()) router.dismissAll();
  router.navigate(tab);
  if (then) router.push(then);
}
